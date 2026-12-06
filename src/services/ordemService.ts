import { Ordem, IOrdem } from "../models/Ordem";
export function idValido(id: string) {
    if (id.length !== 24) return false;

    for (const caractere of id.toLowerCase()) {
        if (!"0123456789abcdef".includes(caractere)) return false;
    }

    return true;
}

export function recuperarTodas() {
    return Ordem.find();
}

export function recuperarPorId(id: string) {
    return Ordem.findById(id);
}

export function cadastrar(dados: IOrdem) {
    return Ordem.create({
        cliente: dados.cliente.trim(),
        aparelho: dados.aparelho.trim(),
        defeito: dados.defeito.trim(),
        valor: dados.valor,
        pronto: dados.pronto ?? false,
        imagem: (dados.imagem ?? "").trim()
    });
}

export async function atualizarPorId(id: string, dados: Partial<IOrdem>) {
    const alteracoes: Partial<IOrdem> = {};

    if (dados.cliente !== undefined) alteracoes.cliente = dados.cliente.trim();
    if (dados.aparelho !== undefined) alteracoes.aparelho = dados.aparelho.trim();
    if (dados.defeito !== undefined) alteracoes.defeito = dados.defeito.trim();
    if (dados.valor !== undefined) alteracoes.valor = dados.valor;
    if (dados.pronto !== undefined) alteracoes.pronto = dados.pronto;
    if (dados.imagem !== undefined) alteracoes.imagem = dados.imagem.trim();

    const ordem = await Ordem.findByIdAndUpdate(id, alteracoes);
    if (!ordem) return null;

    return Ordem.findById(id);
}

export function removerPorId(id: string) {
    return Ordem.findByIdAndDelete(id);
}