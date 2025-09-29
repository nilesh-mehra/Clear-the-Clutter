import fs from "fs/promises"
import fsn from "fs";
import path from "path"

let basePath = "D:/gg/jod/mod/";

let files = await fs.readdir(basePath);

for (let file of files){
    let ext = file.split(".")[file.split(".").length-1]
    if (ext.length>=1){

        if (fsn.existsSync(path.join(basePath , ext))){
            if (fsn.existsSync(path.join(basePath ,ext ,file))){

                fs.rename(path.join(basePath ,file ), path.join(basePath , ext ,file));
            }
            else{
                console.log("file already moved to folder ")
            }
        }
        else{
            fs.mkdir(path.join(basePath,ext));
            fs.rename(path.join(basePath ,file ), path.join(basePath , ext ,file));
    
        }
    }
}
