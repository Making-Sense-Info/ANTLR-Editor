import * as Vtl21 from "@making-sense/vtl-2-1-antlr-tools-ts";
import { validate } from "../../utils/ParserFacade";

const validateExpr = validate({
    Lexer: Vtl21.Lexer,
    Parser: Vtl21.Parser,
    initialRule: "expr"
});

const validateStart = validate({
    Lexer: Vtl21.Lexer,
    Parser: Vtl21.Parser,
    initialRule: "start"
});

describe("ParserFacade + VTL 2.1 (SDMX + Trevas dedup)", () => {
    it("accepts empty / whitespace input", () => {
        expect(validateExpr("")).toEqual([]);
        expect(validateExpr("   \n\t")).toEqual([]);
        expect(validateStart("")).toEqual([]);
    });

    it("parses scalar expressions with expr", () => {
        expect(validateExpr("1 + 2")).toEqual([]);
        expect(validateExpr("case when true then 1 else 0")).toEqual([]);
        expect(validateExpr('"A" in { "A", "B" }')).toEqual([]);
        expect(validateExpr("1.0")).toEqual([]);
    });

    it("reports leftover tokens after expr", () => {
        const errors = validateExpr("a ::::: junk");
        expect(errors.length).toBeGreaterThan(0);
        expect(errors.some(e => /extraneous input|expecting <EOF>/i.test(e.message))).toBe(true);
    });

    it("parses assignment scripts with start", () => {
        expect(validateStart("ds := 1;")).toEqual([]);
        expect(
            validateStart(
                'ds_out := ds_in [calc c := case when r < 0.2 then "Low" else "High"];'
            )
        ).toEqual([]);
    });

    it("rejects bare expressions under start", () => {
        const errors = validateStart("1 + 2");
        expect(errors.length).toBeGreaterThan(0);
    });
});
