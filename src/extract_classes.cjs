const fs = require('fs');
const path = require('path');

const srcDir = path.join('c:', 'Users', 'kulzu', 'Desktop', 'firstReactProject', 'src');

function getFiles(dir) {
    const files = [];
    const list = fs.readdirSync(dir);
    for (const file of list) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            files.push(...getFiles(filePath));
        } else if (filePath.endsWith('.jsx')) {
            files.push(filePath);
        }
    }
    return files;
}

const jsxFiles = getFiles(srcDir);
const classNames = new Set();
const classCounts = {};

jsxFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf-8');
    const matches = content.match(/className="([^"]+)"/g);
    if (matches) {
        matches.forEach(match => {
            const cn = match.replace('className="', '').replace('"', '').trim();
            if (cn && cn.split(' ').length > 2) {
                classNames.add(cn);
                if (!classCounts[cn]) classCounts[cn] = [];
                classCounts[cn].push(path.basename(file));
            }
        });
    }
});

const sorted = Array.from(classNames).sort();
let output = '';
sorted.forEach(cn => {
    output += `[${classCounts[cn].join(', ')}] -> "${cn}"\n`;
});
output += `\nTotal unique long classNames: ${sorted.length}\n`;
fs.writeFileSync(path.join(srcDir, 'classes_output.txt'), output, 'utf-8');
