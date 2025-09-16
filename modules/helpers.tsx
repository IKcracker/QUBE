import { laptops } from "@/data";
import { Laptop } from "@/types";

export const getLaptop = (id:number):Laptop|undefined=>{
    return laptops.find(laptop => laptop.id === id)
}