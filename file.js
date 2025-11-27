// 写入文件
// const fs = require('fs');
// const path = require('path')

// const content = '你好，世界!';

// try {
//   fs.writeFile(path.resolve(__dirname, '\\node\\Users\\test2.txt'), content, {
//     flag: 'w+'
//   }, (err) => {
//     console.log("err", err);
//   });
// } catch (err) {
//   console.error(err);
// }

// import { copyFile, constants } from 'node:fs/promises';

// try {
//   await copyFile('source.txt', 'destination.txt');
//   console.log('source.txt was copied to destination.txt');
// } catch {
//   console.error('The file could not be copied');
// }

// // By using COPYFILE_EXCL, the operation will fail if destination.txt exists.
// try {
//   await copyFile('source.txt', 'destination.txt', constants.COPYFILE_EXCL);
//   console.log('source.txt was copied to destination.txt');
// } catch {
//   console.error('The file could not be copied');
// } 

// 异步地将数据追加到文件，如果该文件尚不存在，则创建该文件。 data 可以是字符串或 <Buffer>。
const fs = require('node:fs');

fs.appendFile('message.txt', 'data to append', 'utf8', () => {
  console.log("回调成功!");
}); 