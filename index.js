import express from "express"
import { readFromJson, writeToJson } from "./services/servich.file.js"

await writeToJson("./DB/ordes.jsom", [])

