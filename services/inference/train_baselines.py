"""
NeuroKey Baseline ML Training & Model Evaluation Pipeline
Trains Logistic Regression, SVM, and Random Forest on spectral band features
using participant-aware GroupKFold validation to prevent sample leakage.
"""
import os
import json
import pickle
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import GroupKFold
from sklearn.metrics import classification_report, confusion_matrix, balanced_accuracy_score
from services.signal.generator import MockSignalAdapter
from services.inference.preprocessor import EEGPreprocessor


CLASSES = ["REST", "LEFT_HAND", "RIGHT_HAND", "FEET"]
CLASS_TO_IDX = {c: i for i, c in enumerate(CLASSES)}


def generate_synthetic_trial_dataset(num_participants=5, trials_per_class=20):
    preprocessor = EEGPreprocessor()
    X = []
    y = []
    groups = []  # Participant IDs to prevent data leakage

    for p_id in range(num_participants):
        adapter = MockSignalAdapter(seed=100 + p_id)
        adapter.connect()

        for c_idx, label in enumerate(CLASSES):
            adapter.set_intent(label)
            for _ in range(trials_per_class):
                # 1 second trial = 250 samples
                chunk = adapter.stream_chunk(sample_count=250)
                raw_data = np.array(chunk.data)
                filtered = preprocessor.filter_signal(raw_data)
                features = preprocessor.extract_bandpowers(filtered)
                X.append(features)
                y.append(c_idx)
                groups.append(p_id)

        adapter.disconnect()

    return np.array(X), np.array(y), np.array(groups)


def train_and_evaluate():
    os.makedirs("services/inference/model_artifacts", exist_ok=True)
    print("Generating participant-stratified synthetic BCI dataset...")
    X, y, groups = generate_synthetic_trial_dataset(num_participants=6, trials_per_class=30)
    print(f"Dataset shape: X={X.shape}, y={y.shape}, Unique Groups={len(np.unique(groups))}")

    models = {
        "LogisticRegression": LogisticRegression(max_iter=1000, random_state=42),
        "SVM_Linear": SVC(kernel="linear", probability=True, random_state=42),
        "RandomForest": RandomForestClassifier(n_estimators=100, random_state=42)
    }

    gkf = GroupKFold(n_splits=5)
    evaluation_results = {}

    for name, clf in models.items():
        print(f"Training and validating {name} via GroupKFold...")
        fold_scores = []
        y_true_all = []
        y_pred_all = []

        for train_idx, test_idx in gkf.split(X, y, groups):
            X_train, X_test = X[train_idx], X[test_idx]
            y_train, y_test = y[train_idx], y[test_idx]

            clf.fit(X_train, y_train)
            preds = clf.predict(X_test)

            score = balanced_accuracy_score(y_test, preds)
            fold_scores.append(score)
            y_true_all.extend(y_test)
            y_pred_all.extend(preds)

        mean_acc = float(np.mean(fold_scores))
        cm = confusion_matrix(y_true_all, y_pred_all).tolist()
        report = classification_report(y_true_all, y_pred_all, target_names=CLASSES, output_dict=True)

        evaluation_results[name] = {
            "mean_balanced_accuracy": round(mean_acc, 4),
            "fold_scores": [round(s, 4) for s in fold_scores],
            "confusion_matrix": cm,
            "classes": CLASSES,
            "classification_report": report
        }
        print(f"{name} Mean Balanced Accuracy: {mean_acc:.4f}")

    # Train final deployment model on full dataset (RandomForest as primary baseline)
    best_model_name = "RandomForest"
    final_clf = models[best_model_name]
    final_clf.fit(X, y)

    model_payload = {
        "model_name": best_model_name,
        "model_version": "v1.0.0-rf-baseline",
        "preprocessor_version": "1.2.0-butterworth-welch",
        "classes": CLASSES,
        "class_to_idx": CLASS_TO_IDX,
        "training_data_type": "SYNTHETIC_MOTOR_IMAGERY",
        "evaluation_summary": evaluation_results[best_model_name]
    }

    with open("services/inference/model_artifacts/model.pkl", "wb") as f:
        pickle.dump(final_clf, f)

    with open("services/inference/model_artifacts/metadata.json", "w") as f:
        json.dump(model_payload, f, indent=2)

    with open("services/inference/model_artifacts/benchmark_report.json", "w") as f:
        json.dump(evaluation_results, f, indent=2)

    print("Baseline models trained and saved to services/inference/model_artifacts/")
    return evaluation_results


if __name__ == "__main__":
    train_and_evaluate()
