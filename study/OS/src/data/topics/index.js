import intro from './intro.js';
import processes from './processes.js';
import threads from './threads.js';
import scheduling from './scheduling.js';
import sync from './sync.js';
import deadlocks from './deadlocks.js';
import memory from './memory.js';
import virtualMem from './virtualMem.js';
import filesystems from './filesystems.js';
import syscalls from './syscalls.js';
import linux from './linux.js';

export const topics = [
  intro,
  processes,
  threads,
  scheduling,
  sync,
  deadlocks,
  memory,
  virtualMem,
  filesystems,
  syscalls,
  linux
];

export const topicsMap = topics.reduce((acc, topic) => {
  acc[topic.id] = topic;
  return acc;
}, {});
