import archetypes from "../content/archetypes.json" with { type: "json" };
import motifs from "../content/motifs.json" with { type: "json" };
import themes from "../content/themes.json" with { type: "json" };
import tones from "../content/tones.json" with { type: "json" };
import types from "../content/types.json" with { type: "json" };

export const contentLoader = {
    /**
     * @returns {{ archetypes: string[], motifs: string[], themes: string[], tones: string[], types: string[] } }
     */
    getAll() {
        return {
            archetypes,
            motifs,
            themes,
            tones,
            types,
        };
    },

    /**
     * @param {"archetypes" | "motifs" | "themes" | "tones" | "types"} key
     * @returns {string[]}
     */
    get(key) {
        const content = this.getAll();
        if (!(key in content)) {
            throw new RangeError(`Invalid content key: ${key}`);
        }
        return content[key];
    }
}
