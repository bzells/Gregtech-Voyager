ServerEvents.recipes((event) => {
    /**
     * Creates a golem production recipe.
     *
     * @param {string} golem_item - The golem item ID, e.g. 'voyager_golems:spring_golem'
     * @param {string} golem_block - The required adjacent block ID, e.g. 'minecraft:dirt'
     * @param {number} golem_level - The minimum golem level required
     * @param {number} time - The production points required to complete the recipe
     * @param {Array<[string, number]>} outputs - Array of [item ID, count] pairs.
     *     Example: [['minecraft:stick', 4], ['minecraft:oak_planks', 2]]
     */
function golemProduction(golem_item, golem_block, golem_level, time, outputs) {
    event.custom({
        type: 'voyager_golems:golem_production',
        golem: golem_item,
        block: golem_block,
        golem_level: golem_level,
        production_points: time * 20,
        outputs: outputs.map(([item, count]) => ({
            item: item,
            count: count
        }))
    });
}

function petro_golem(golem_block, golem_level, time, outputs)
{
    golemProduction("voyager_golems:petro_golem", golem_block, golem_level, time, outputs);
}

    petro_golem("minecraft:oak_log", 1, 2,
        [
            ["kubejs:lubricant_jelly", 2]
        ]
    )

    petro_golem("gtceu:rubber_log", 3, 2,
        [
            ["kubejs:methane_jelly", 1]
        ]
    )

    petro_golem("minecraft:blackstone", 10, 4,
        [
            ["kubejs:petro_jelly", 1]
        ]
    )

    petro_golem("minecraft:blackstone", 25, 6,
        [
            ["kubejs:dark_petro_jelly", 1]
        ]
    )

    petro_golem("gtceu:titanium_carbide_block", 30, 3,
        [
            ["kubejs:gasoline_jelly", 1]
        ]
    )

    function jelly_extract(jelly, eut, time, output)
    {
        event.recipes.gtceu.extractor
        (`${jelly}_jelly_to_${output.split(":")[1].split(" ")[0]}`)
        .itemInputs(`kubejs:${jelly}_jelly`)
        .outputFluids(output)
        .duration(time * 20)
        .EUt(eut)
    }

    jelly_extract("petro", 8, 2, "gtceu:oil 500")
    jelly_extract("dark_petro", 480, 4, "gtceu:toluene 500")
    jelly_extract("methane", 2, 1, "gtceu:methane 75")
    jelly_extract("lubricant", 8, 4, "gtceu:lubricant 500")
    jelly_extract("gasoline", 480, 0.5, "gtceu:gasoline 1000")
    


});
