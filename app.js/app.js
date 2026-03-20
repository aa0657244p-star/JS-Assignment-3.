1
const path_module = require("path");
function logCurrentDetails() {
    console.log(__filename);
    console.log(__dirname);
}
logCurrentDetails();


2
const p_tools = require("path");
function getFileName(filePath) {
    return p_tools.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));


3
const myPathLib = require("path");
function buildPathFromObj(pathObj) {
    return myPathLib.format(pathObj);
}
console.log(buildPathFromObj({ dir: "/folder", name: "app", ext: ".js" }));

4
const ext_tool = require("path");
function getFileExtension(filePath) {
    return ext_tool.extname(filePath);
}
console.log(getFileExtension("/docs/readme.md"));


5
const parser_path = require("path");
function parseMyPath(filePath) {
    const info = parser_path.parse(filePath);
    return { name: info.name, extension: info.ext };
}
console.log(parseMyPath("/home/app/main.js"));


6
const checkPath = require("path");
function isAbsolutePath(filePath) {
    return checkPath.isAbsolute(filePath);
}
console.log(isAbsolutePath("/home/user/file.txt"));


7
const joiner = require("path");
function joinSegments() {
    return joiner.join("src", "components", "App.js");
}
console.log(joinSegments());


8
const res_path = require("path");
function resolvePath(relPath) {
    return res_path.resolve(relPath);
}
console.log(resolvePath("./index.js"));


9
const p9 = require("path");
function joinTwo(p1, p2) {
    return p9.join(p1, p2);
}
console.log(joinTwo("folder1", "folder2/file.txt"));


10
const fileSystem = require("fs");
function deleteFileAsync(filePath) {
    fileSystem.unlink(filePath, (err) => {
        if (!err) console.log("The file is deleted.");
    });
}


11
const fs_sync = require("fs");
function createFolderSync(dirName) {
    if (!fs_sync.existsSync(dirName)) {
        fs_sync.mkdirSync(dirName);
        console.log("Success");
    }
}


12
const Ev = require("events");
const startEmitter = new Ev();
startEmitter.on("start", () => console.log("Welcome event triggered!"));
startEmitter.emit("start");


13
const E_Emitter = require("events");
const login_event = new E_Emitter();
login_event.on("login", (name) => console.log("User logged in: " + name));
login_event.emit("login", "Ahmed");


14
const fs_read = require("fs");
function readFileContent(path) {
    try {
        const data = fs_read.readFileSync(path, "utf8");
        console.log("File content: " + data);
    } catch (e) {}
}


15
const fs_write = require("fs");
function writeFileAsync(path, txt) {
    fs_write.writeFile(path, txt, (err) => {
        if (!err) console.log("Async save");
    });
}


16
const fs_check = require("fs");
function dirExists(p) {
    console.log(fs_check.existsSync(p));
}


17
const systemInfo = require("os");
function getOSInfo() {
    console.log({ OS: systemInfo.platform(), Architecture: systemInfo.arch() });
}
getOSInfo();

