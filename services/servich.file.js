import fs from "fs/promises";

export async function readFromJson(path) {
  try {
    const text = await fs.readFile(path, "utf-8");
    return JSON.parse(text || []);
  } catch (e) {
    console.log(e);
    return []
  }
}


export async function writeToJson(path, data){
    try{
        await fs.writeFile(path, JSON.stringify(data, null, 2), "utf-8")
        return {ok: true, message: "File created successfully"}
    }catch(e){
        console.log(e);
        
    }
}