/**
 * Runtime interop for `@making-sense/antlr4ng` (CJS-only npm package).
 *
 * Works in Storybook/webpack (browser) and Vitest without Node's `module` built-in.
 * Prefer `default` when present (CJS interop), else the namespace itself.
 */
import * as AntlrNamespace from "@making-sense/antlr4ng";

type AntlrModule = typeof import("@making-sense/antlr4ng");

function resolveAntlr(): AntlrModule {
    const ns = AntlrNamespace as AntlrModule & { default?: AntlrModule };
    const candidate = ns.default ?? ns;
    if (typeof (candidate as AntlrModule).CharStream?.fromString === "function") {
        return candidate as AntlrModule;
    }
    if (typeof ns.CharStream?.fromString === "function") {
        return ns;
    }
    return candidate as AntlrModule;
}

const Antlr = resolveAntlr();

export const CharStream = Antlr.CharStream;
export const CommonTokenStream = Antlr.CommonTokenStream;
export const Token = Antlr.Token;
export const Lexer = Antlr.Lexer;
