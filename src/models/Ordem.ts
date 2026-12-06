import { Schema, model } from "mongoose";

export interface IOrdem {
    cliente: string;
    aparelho: string;
    defeito: string;
    valor: number;
    pronto: boolean;
    imagem: string;
}

const ordemSchema = new Schema<IOrdem>({
    cliente: String,
    aparelho: String,
    defeito: String,
    valor: Number,
    pronto: Boolean,
    imagem: String
});

export const Ordem = model<IOrdem>("Ordem", ordemSchema);