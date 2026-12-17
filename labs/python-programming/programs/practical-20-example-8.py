class HashTable:
    def __init__(self, size=5):
        self.buckets = [[] for _ in range(size)]
    def bucket(self, key):
        return self.buckets[key % len(self.buckets)]
    def put(self, key, value):
        bucket = self.bucket(key)
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return
        bucket.append((key, value))
    def get(self, key):
        for k, v in self.bucket(key):
            if k == key:
                return v
        return None
    def delete(self, key):
        bucket = self.bucket(key)
        for i, (k, v) in enumerate(bucket):
            if k == key:
                del bucket[i]
                return True
        return False
keys = list(map(int, input().split()))
target = int(input())
h = HashTable()
for key in keys:
    h.put(key, key ** 2)
print('Buckets:', h.buckets)
print('Lookup:', h.get(target))
print('Deleted:', h.delete(target))
print('Buckets:', h.buckets)
