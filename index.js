class HashMap {
    constructor (capacity = 2, loadFactor = 0.75) {
        this.capacity = capacity;
        this.loadFactor = loadFactor;
        this.buckets = Array(this.capacity).fill(null);
        this.size = 0;
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i of key) {
            hashCode += hashCode + primeNumber * key.charCodeAt(i);
        }

        return hashCode % this.capacity;
    }

    set(key, value) {
        const index = this.hash(key);
        if (index < 0 || index >= this.capacity) {
            throw new Error('Index out of bounds');
        }

        if (this.buckets[index] === null) {
            this.buckets[index] = [];
        }

        for (let pair of this.buckets[index]) {
            if (pair[0] === key) {
                pair[1] = value;
                return;
            }
        }

        this.buckets[index].push([key, value]);
        this.size++;

        if ((this.size / this.capacity) > this.loadFactor) {
            const oldBuckets = this.buckets;
            this.capacity *= 2;
            this.buckets = Array(this.capacity).fill(null);
            this.size = 0;

            for (let bucket of oldBuckets) {
                if (bucket !== null) {
                    for (let [k, v] of bucket) {
                        this.set(k, v);
                    }
                }
            }
        }
    }

    get(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let pair of bucket) {
            if (pair[0] === key) {
                return pair[1];
            }
            return null;
        }
    }

    has(key) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        for (let pair of bucket) {
            if (pair[0] === key) {
                return true;
            }
        }
        return false;
    }

    remove(key) { //to review;
        const index = this.hash(key);
        const bucket = this.buckets[index];
        
        if (!bucket) return false;

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1);
                this.size--;

                if (bucket.length === 0) {
                    this.buckets[index] = null;
                }

                return true;
            }
        }

        return false;
    }

    length() {
        return this.size;
    }

    clear() {
        this.capacity = 2;
        this.buckets = Array(this.capacity).fill(null);
        this.size = 0;
    }

    keys() {
        const array = [];

        this.buckets.forEach(bucket => {
            if (bucket) {
                bucket.forEach(pair => {
                    array.push(pair[0]);
                });
            }
        });

        return array;
    }

    values() {
        const array = [];

        this.buckets.forEach(bucket => {
            if (bucket) {
                bucket.forEach(pair => {
                    array.push(pair[1]);
                });
            }
        });

        return array;
    }

    entries() {
         const array = [];

        this.buckets.forEach(bucket => {
            if (bucket) {
                bucket.forEach(pair => {
                    array.push(pair);
                });
            }
        });

        return array;
    }
}

const test = new HashMap();


