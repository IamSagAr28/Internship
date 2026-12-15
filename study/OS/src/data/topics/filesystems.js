export default {
  id: "filesystems",
  title: "File Systems & Disk Management",
  difficulty: "Medium",
  timeToRead: "18 mins",
  companies: ["Microsoft", "Google", "Amazon", "Oracle", "Cisco"],
  summary5Min: "A File System manages how data is stored and retrieved on disk. Storage allocation methods include Contiguous, Linked, and Indexed. In Unix/Linux, each file is represented by an Inode (contains metadata and direct/indirect block pointers). File Descriptors are indices in a process's file descriptor table, pointing to the kernel's open file table. Hard Links point to the same inode; Soft Links (symlinks) are files containing path text.",
  summary15Min: "Operating systems organize raw block storage into file abstractions. File Allocation: 1. Contiguous: fast sequential reads, suffers external fragmentation. 2. Linked: blocks are scattered; sequential access is slow, random access is impossible. 3. Indexed: index block stores pointers to data blocks; resolves fragmentation and random access. Unix uses the Inode structure (stores metadata like owner, size, permissions, and direct/indirect block pointers). Hard Links share the same inode number (file is deleted only when reference count hits 0); Soft Links (symlinks) are unique files containing path strings (broken if target file moves). Journaling logs transactions to prevent file system corruption during crashes.",
  summary30Min: "File Systems organize storage. Key concepts: 1. Directory Structure: Maps text names to inode index numbers. 2. Allocation Methods: Contiguous (bad for dynamic files), Linked (no random access), Indexed (uses index nodes, best for random access). 3. Inodes: Block pointers list direct addresses (usually 12), single indirect, double indirect, and triple indirect pointers to scale file size. 4. Handles: Process File Descriptor (FD) table -> Kernel Open File table (tracks offset, write modes) -> Active Inode table (points to disk blocks). 5. Links: Hard Link (increment inode link count) vs Symbolic Link (pointer to filename). 6. Journaling: Writes change records to a circular buffer before modifying disk sectors (prevents corruption in ext4, NTFS).",
  sections: {
    intro: {
      title: "1. Introduction",
      content: "A **File System** is a software structure that the operating system uses to organize, store, name, and retrieve files on a physical storage drive (SSD, HDD). Without a file system, a disk is just a massive array of raw sectors, and you would have to remember: 'My resume is written from sector 1202 to sector 1209.'"
    },
    need: {
      title: "2. Why We Need It",
      content: "We need file systems to:\n1. **Provide Abstraction**: Wrap raw disk blocks into 'files' and 'folders' directories.\n2. **Manage Metadata**: Track who owns the file, modification timestamps, and permissions.\n3. **Handle Free Space**: Coordinate which disk blocks are empty and allocate them to files dynamically without corruption."
    },
    working: {
      title: "3. Internal Working",
      content: "When an application opens a file:\n1. The OS parses the directory tree to find the file's **Inode Number**.\n2. In Unix, the **Inode (Index Node)** is retrieved. It contains the file's owner, size, access permissions, and a list of physical disk block addresses containing the content.\n3. The process is given a **File Descriptor (FD)**, which points to a slot in the Kernel's **Open File Table**, which tracks the file offset pointer."
    },
    diagrams: {
      title: "4. Visual Diagrams",
      content: `File Descriptors and Inodes:

Process FD Table          Kernel Open File Table       Kernel Inode Table
+---------------+         +-----------------------+     +-------------------+
| FD 0 (stdin)  |         | Offset: 0, Mode: Read |     | Inode 422 (File A)|
+---------------+         +-----------------------+     | - Size: 14KB      |
| FD 3 (file.txt) ------->| Offset: 256, Mode: R/W ---->| - Pointers to disk|
+---------------+         +-----------------------+     +-------------------+
| FD 4 (dup FD)  --------^                             | Inode 510 (File B)|
+---------------+                                       +-------------------+`
    },
    analogy: {
      title: "5. Real Life Analogy",
      content: "Think of a **Public Library**:\n\n* **The Inode** is the library **Card Catalog** entry. It lists the book metadata (author, genre) and specifies which shelf corridors (block pointers) hold the actual pages.\n* **A Hard Link** is like pasting another label in the database pointing to the *same* card catalog drawer. If you remove the first index label, the catalog card and the book pages still exist.\n* **A Soft Link** is a Post-it note that says: 'Look at catalog card drawer 422.' If you destroy catalog card 422, the Post-it note is broken (dangling pointer)."
    },
    explanation: {
      title: "6. Detailed Explanation",
      content: "### Block Allocation Methods\n* **Contiguous Allocation**: Files occupy consecutive blocks on disk. Extremely fast sequential reads, but suffers from external fragmentation and difficulty growing files.\n* **Linked Allocation**: Blocks are scattered. Each block contains a pointer to the next block. Simple, no fragmentation, but random access is impossible (to read block 10, you must read blocks 1-9 sequentially).\n* **Indexed Allocation**: An 'Index Block' holds pointers to all the file's data blocks. Excellent random access, but wastes space for small files (paying a block overhead for 1 byte of data).\n\n### Inode Pointer Anatomy\nTo support files from bytes to terabytes, an inode uses dynamic pointing:\n1. **Direct Pointers** (typically 12): Point directly to data blocks. Handles small files instantly.\n2. **Single Indirect Pointer**: Points to a block filled with data block pointers.\n3. **Double Indirect Pointer**: Points to a block pointing to blocks of data pointers.\n\n### Hard vs Soft Links\n* **Hard Link**: A directory entry that associates a name with an existing inode. Hard links share the same inode number. Deleting a file decrements the inode's link count; the file content is deleted only when link count reaches 0.\n* **Soft Link (Symbolic Link / Symlink)**: A distinct file whose content is the path text of another file. If the original file is deleted or renamed, the symlink becomes 'dangling' (broken)."
    },
    flow: {
      title: "7. Internal Flow",
      content: "How write() transfers to block storage:\n\nUser calls write(fd, buf, size) in process\n  ↓\nKernel verifies fd exists in Process Table, checks write permissions\n  ↓\nKernel maps offset to target logical block using Inode pointers\n  ↓\nKernel writes to Buffer Cache in RAM (returns success immediately to app)\n  ↓\nJournaling logs transaction -> background daemon flushes cache to Disk sectors"
    },
    advantages: {
      title: "8. Advantages",
      content: [
        "**Hierarchy**: Directory trees allow logical grouping of user data.",
        "**Fast Offsets**: Index tables (inodes) allow constant-time seek operations to arbitrary file locations."
      ]
    },
    disadvantages: {
      title: "9. Disadvantages",
      content: [
        "**Metadata Overhead**: Disk sectors must be sacrificed to host Inode tables and free-space bitmaps, reducing actual usable storage size.",
        "**Disk Fragmentation**: Over time, file edits scatter blocks across the disk, increasing mechanical seek delay on HDDs (less impact on SSDs)."
      ]
    },
    osUsage: {
      title: "10. Real Operating System Usage",
      content: "* **Linux**: Uses file systems like **ext4** (extended 4) or XFS. Under ext4, journaling tracks disk changes to prevent corruption during power cuts. Everything in Unix is abstracted as a file (sockets, pipes, devices) using the Virtual File System (VFS) interface.\n* **Windows**: Uses **NTFS** (New Technology File System). It uses a Master File Table (MFT) instead of an Inode table to record metadata and data blocks."
    },
    misconceptions: {
      title: "11. Common Misconceptions",
      content: "**Misconception: 'If I delete a file, its blocks are wiped immediately.'**\n\n**Reality**: Deleting a file (`rm` in Linux) only deletes the directory link and decrements the inode's reference count. If count hits 0, the blocks are marked as 'Free' in the OS allocation bitmap, but their binary contents remain on disk until overwritten by new data. This is how data recovery tools restore deleted files."
    },
    traps: {
      title: "12. Interview Traps",
      content: "**Interviewer: 'What is the purpose of a Journaling File System?'**\n\n**Trap**: 'It speeds up read operations by keeping logs.'\n**Correct SDE Answer**: 'No, journaling is for crash consistency. Modifying a file requires multiple disk writes: allocating blocks, updating the inode pointer, and writing the data. If power cuts mid-way, the file system is corrupted. A journaling file system writes the plan to a dedicated log area (the Journal) before executing the writes. If a crash occurs, the OS reads the journal at boot and replays or rolls back the half-finished write, repairing the file system in seconds without scanning the whole disk.'"
    },
    comparisons: {
      title: "13. Comparison Tables",
      headers: ["Metric", "Hard Link", "Soft Link (Symlink)"],
      rows: [
        ["Inode Number", "Identical to original file's inode number", "Has its own distinct inode number"],
        ["Content", "Points directly to the file data block", "Contains target file path string"],
        ["Cross-Partition Support", "No (cannot span different disk partitions)", "Yes (can point to files on other partitions/networks)"],
        ["Directory Linking", "Not allowed for directories (prevents loops)", "Allowed for directories"],
        ["Target Deleted Behavior", "Link remains active; content remains accessible", "Link breaks (dangling link error)"]
      ]
    },
    code: {
      title: "14. Code Examples",
      language: "c",
      code: `#include <stdio.h>
#include <sys/stat.h>
#include <sys/types.h>
#include <unistd.h>

int main() {
    struct stat file_stat;

    // stat() retrieves inode details from path
    if (stat("example.txt", &file_stat) < 0) {
        perror("Stat Failed");
        return 1;
    }

    printf("File Inode: %ld\\n", (long)file_stat.st_ino);
    printf("File Size: %ld bytes\\n", (long)file_stat.st_size);
    printf("Number of Hard Links: %ld\\n", (long)file_stat.st_nlink);
    printf("File Permissions Mode: %o\\n", file_stat.st_mode);

    return 0;
}`,
      annotations: [
        "Line 6: declares standard POSIX structure to store disk metadata.",
        "Line 9: stat() is a system call executing translation from path to inode.",
        "Line 14: st_ino prints the exact identifier index on the block storage system."
      ]
    },
    questions: [
      {
        q: "What is an Inode?",
        a: "An Inode (Index Node) is a metadata structure on Unix-like disk filesystems that contains file properties (permissions, size, owner) and pointers to the physical disk blocks hosting the file content."
      },
      {
        q: "What is a File Descriptor?",
        a: "A File Descriptor (FD) is an integer index inside a process's file table, representing an active handler pointing to an entry in the kernel-wide open file table."
      },
      {
        q: "How does the VFS (Virtual File System) work in Linux?",
        a: "VFS is an abstraction layer in the Linux kernel that provides standard system calls (like open, read, write) to user space, while mapping them to specific filesystem drivers (like ext4, FAT, or NFS) under the hood."
      }
    ],
    hrAnswers: {
      short: "A file system structures blocks of storage into directories and files, using inodes in Linux and the MFT in Windows to locate block pointers.",
      medium: "A file system organizes block data on disks. Unix systems represent files using Inodes containing permissions, size, and pointers to block sectors. A process accesses files using integer File Descriptors pointing to open file entries. Inodes also manage link counts, facilitating Hard Links (same inode) and Symbolic Links (path pointer text).",
      detailed: "A file system translates raw disk blocks into file systems. When a path is parsed, the directory structure maps names to Inode index integers. The kernel fetches the Inode, containing file size, ownership, and pointers (direct, single indirect, double indirect). When a process calls `open()`, the OS maps the file to a Process File Descriptor, referencing the global Open File Table which maintains file offset cursors. File systems like ext4 utilize Journaling: writes are registered to a circular buffer before execution, preventing corruption in power-cut scenarios. Hard links reference identical inodes, whereas Soft links store target path text as file contents."
    },
    cheatSheet: [
      { term: "Inode", meaning: "Disk index node containing metadata and block pointers for a file." },
      { term: "File Descriptor", meaning: "Non-negative integer mapping an active process file pointer." },
      { term: "Hard Link", meaning: "Directory entry sharing the identical Inode index of target file." },
      { term: "Journaling", meaning: "Log-ahead transaction system to secure storage integrity from crashes." }
    ],
    goldAnswer: {
      q: "Explain why Hard Links cannot cross file systems, but Soft Links can.",
      a: "An Inode table is local to a specific disk partition. Inode number 422 on Partition A is a totally different file from Inode number 422 on Partition B. A Hard Link works by adding a directory entry that references a specific inode number directly. Thus, if a hard link attempted to span to Partition B, it would reference a random, unrelated file at that inode index. In contrast, a Soft Link (Symlink) is a normal file containing a plain text string representing the target file's path (e.g., `/mnt/storage/docs/info.txt`). When the OS evaluates the symlink, it simply executes a fresh path lookup, allowing it to seamlessly navigate to other mounted drives or network shares."
    },
    followUps: {
      flow: [
        { q: "What is an Inode?", next: "How do inodes point to blocks?" },
        { q: "How do inodes point to blocks?", next: "What is the difference between a hard link and a symbolic link?" },
        { q: "What is the difference between a hard link and a symbolic link?", next: "How does the filesystem handle file deletion?" }
      ]
    }
  },
  flashcards: [
    { q: "What is the default Inode reference count for a newly created file?", a: "1 (the name link inside its parent directory)." },
    { q: "Do symbolic links share the same inode as the source file?", a: "No, they have their own unique inode which contains the path string." },
    { q: "What does the Unix command 'ln' do by default?", a: "It creates a Hard Link (use -s for symbolic links)." },
    { q: "What is the purpose of indirect pointers in an Inode?", a: "To allow the inode to point to secondary block lists, enabling files to grow larger than the direct pointer limits." },
    { q: "Which file system is standard on modern Windows drives?", a: "NTFS." }
  ],
  mcqs: [
    {
      q: "What is the maximum number of blocks that can be accessed directly from a standard 12-pointer inode?",
      options: ["12", "1024", "4096", "Unlimited"],
      answer: 0,
      explanation: "A standard inode has exactly 12 direct pointers, allowing direct access to the first 12 data blocks of the file before requiring indirect blocks."
    },
    {
      q: "What occurs to the file contents if a file has 3 hard links, and you delete the original file name?",
      options: ["The file contents are deleted", "The inode reference count is decremented to 2, and file remains accessible", "The system crashes", "The file is converted to a symlink"],
      answer: 1,
      explanation: "Deleting a file name decrements the inode's link count. The file is only deleted when link count hits 0. With 2 remaining hard links, it remains accessible."
    },
    {
      q: "Which allocation method suffers from slow random access and cannot execute seek operations easily?",
      options: ["Contiguous Allocation", "Indexed Allocation", "Linked Allocation", "FAT Table Allocation"],
      answer: 2,
      explanation: "Linked Allocation blocks contain pointers to subsequent blocks. To reach block N, you must traverse blocks 1 through N-1 sequentially, making random access slow."
    }
  ]
};
