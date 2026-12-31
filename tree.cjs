const fs = require('fs');
const path = require('path');
const EXCLUDED_ITEMS = [
    'node_modules',
    '.git',
    'tree.cjs',
    '.DS_Store',
    'README.md',
    'tool.html',
    'Supabase_schema.sql',
];
let totalFiles = 0;
function printTree(dir, prefix = '') {
    let files = fs
        .readdirSync(dir)
        .filter(file => !EXCLUDED_ITEMS.includes(file))
        .sort((a, b) => {
            const aPath = path.join(dir, a);
            const bPath = path.join(dir, b);
            const aIsDir = fs.statSync(aPath).isDirectory();
            const bIsDir = fs.statSync(bPath).isDirectory();
            if (aIsDir && !bIsDir) return -1;
            if (!aIsDir && bIsDir) return 1;
            return a.localeCompare(b);
        });
    files.forEach((file, index) => {
        const isLast = index === files.length - 1;
        const fullPath = path.join(dir, file);
        const stats = fs.statSync(fullPath);
        const connector = isLast ? '└── ' : '├── ';
        const nextPrefix = prefix + (isLast ? '    ' : '│   ');
        const displayName = stats.isDirectory() ?
            `${file}/` :
            file;
        console.log(prefix + connector + displayName);
        if (stats.isDirectory()) {
            printTree(fullPath, nextPrefix);
        } else {
            totalFiles++;
        }
    });
}
console.log('\nQuanLyChiTieu/\n');
printTree('.');
console.log(`\n#Tổng files: ${totalFiles}\n`);