type QueueItem = {
  resolve: () => void;
  reject: (error: Error) => void;
};

let isRefreshing = false;
let queue: QueueItem[] = [];

export const refreshQueue = {
  isRefreshing: () => isRefreshing,

  setRefreshing: (value: boolean) => {
    isRefreshing = value;
  },

  add(resolve: () => void, reject: (error: Error) => void): void {
    queue.push({ resolve, reject });
  },

  resolve(): void {
    if (queue.length === 0) return;

    const currentQueue = queue;
    queue = [];

    currentQueue.forEach((item) => item.resolve());
  },

  reject(error: Error): void {
    if (queue.length === 0) return;

    const currentQueue = queue;
    queue = [];

    currentQueue.forEach((item) => item.reject(error));
  },
};
