import { Request, Response } from "express";
import * as ordemService from "../services/ordemService";
import type { IOrdem } from "../models/Ordem";

function textoValido(texto: unknown) {
    return typeof texto === "string" && texto.trim() !== "";
}

function dadosValidos(dados: Partial<IOrdem> | undefined, cadastro: boolean) {
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) return false;

    if ((cadastro || dados.cliente !== undefined) && !textoValido(dados.cliente)) return false;
    if ((cadastro || dados.aparelho !== undefined) && !textoValido(dados.aparelho)) return false;
    if ((cadastro || dados.defeito !== undefined) && !textoValido(dados.defeito)) return false;

    if (cadastro || dados.valor !== undefined) {
        if (typeof dados.valor !== "number" || !Number.isFinite(dados.valor) || dados.valor < 0) return false;
    }

    if (dados.pronto !== undefined && typeof dados.pronto !== "boolean") return false;
    if (dados.imagem !== undefined && typeof dados.imagem !== "string") return false;

    return true;
}

export async function recuperarTodas(req: Request, res: Response) {
    try {
        const ordens = await ordemService.recuperarTodas();

        return res.status(200).json(ordens);
    } catch {
        return res.status(500).json({
            mensagem: "Erro ao listar as ordens"
        });
    }
}

export async function cadastrar(req: Request, res: Response) {
    if (!dadosValidos(req.body, true)) {
        return res.status(400).json({ mensagem: "Confira os campos obrigatórios e o valor da ordem" });
    }

    try {
        const ordem = await ordemService.cadastrar(req.body);

        return res.status(201).json(ordem);
    } catch {
        return res.status(500).json({
            mensagem: "Erro ao cadastrar a ordem"
        });
    }
}

export async function recuperarPorId(req: Request, res: Response) {
    const id = String(req.params.id);
    if (!ordemService.idValido(id)) {
        return res.status(400).json({ mensagem: "ID da ordem inválido" });
    }

    try {
        const ordem = await ordemService.recuperarPorId(id);

        if (!ordem) {
            return res.status(404).json({
                mensagem: "Ordem não encontrada"
            });
        }

        return res.status(200).json(ordem);
    } catch {
        return res.status(500).json({
            mensagem: "Erro ao consultar a ordem"
        });
    }
}

export async function atualizarPorId(req: Request, res: Response) {
    const id = String(req.params.id);
    if (!ordemService.idValido(id)) {
        return res.status(400).json({ mensagem: "ID da ordem inválido" });
    }

    if (!dadosValidos(req.body, false)) {
        return res.status(400).json({ mensagem: "Confira os campos obrigatórios e o valor da ordem" });
    }

    try {
        const ordem = await ordemService.atualizarPorId(id, req.body);

        if (!ordem) {
            return res.status(404).json({
                mensagem: "Ordem não encontrada"
            });
        }

        return res.status(200).json(ordem);
    } catch {
        return res.status(500).json({
            mensagem: "Erro ao atualizar a ordem"
        });
    }
}

export async function removerPorId(req: Request, res: Response) {
    const id = String(req.params.id);
    if (!ordemService.idValido(id)) {
        return res.status(400).json({ mensagem: "ID da ordem inválido" });
    }

    try {
        const ordem = await ordemService.removerPorId(id);

        if (!ordem) {
            return res.status(404).json({
                mensagem: "Ordem não encontrada"
            });
        }

        return res.status(204).send();
    } catch {
        return res.status(500).json({
            mensagem: "Erro ao remover a ordem"
        });
    }
}