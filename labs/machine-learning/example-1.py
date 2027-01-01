import io
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

sample = """hours,practice,group,score
1,2,A,43
2,3,B,51
3,,B,63
4,6,A,72
4,6,A,72
5,8,B,83
6,9,A,90"""
df = pd.read_csv(io.StringIO(globals().get('dataset_csv') or sample))
print(df.head(), df.isna().sum(), sep="\n")
clean = df.drop_duplicates()
train, test = train_test_split(clean, test_size=.25, random_state=42)
features = list(clean.select_dtypes(include="number").columns[:-1])
print({"features": features, "training rows": len(train)})
means = train[features].mean()
a = train[features].fillna(means).to_numpy()
b = test[features].fillna(means).to_numpy()
scale = StandardScaler().fit(a)
print("Matrix", a.shape, "Train means", np.mean(a, axis=0))
print("Test z-scores", scale.transform(b))
groups = pd.get_dummies(train.select_dtypes(exclude="number").astype(str)) if len(train.columns) > len(features)+1 else []
print(groups)
plt.hist(a[:, 0], bins=5)
plt.xlabel(features[0])
plt.ylabel("Training rows")
plt.tight_layout()  # The browser collects open figures.
