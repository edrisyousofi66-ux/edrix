export type SaveData={gems:number;found:string[];completed:string[];x:number;z:number;language:'en'|'fa';quality:'low'|'medium'|'high'};
const KEY='edrix-save-v1';
export const defaultSave:SaveData={gems:0,found:[],completed:[],x:0,z:5,language:'en',quality:'high'};
export function loadSave():SaveData{try{return {...defaultSave,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return defaultSave}}
export function storeSave(s:SaveData){localStorage.setItem(KEY,JSON.stringify(s))}
