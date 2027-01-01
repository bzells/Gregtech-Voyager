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
const acids = ["hydrochloric_acid", "sulfuric_acid", "formic_acid", "phosphoric_acid"]
function ore_jelly_proc(ores, color)
{
    ores.forEach((ore, index) =>
{
    event.recipes.gtceu.chemical_reactor(`kjs:${color}_ore_jelly_${ore}_${acids[index]}`)
    .itemInputs(`1x kubejs:${color}_ore_jelly`)
    .circuit(index)
    .itemOutputs(`gtceu:purified_${ore}_ore`)
    .inputFluids(`gtceu:${acids[index % 4]} 250`)
    .chancedOutput(`gtceu:purified_${ores[(index + 1) % ores.length]}_ore`, 2500, 2500)
    .EUt(8)
    .duration(160)

    event.recipes.gtceu.forming_press(`kjs:${color}_ore_jelly_${ore}`)
    .itemInputs(`4x kubejs:${color}_ore_jelly`)
    .circuit(index)
    .itemOutputs(`gtceu:purified_${ore}_ore`)
    .EUt(30)
    .duration(200)
});
}

function voidling_golem(golem_block, golem_level, time, outputs)
{
    golemProduction("voyager_golems:voidling_golem", golem_block, golem_level, time, outputs);
}

    voidling_golem("minecraft:end_stone", 1, 8,
        [
            ["gtceu:endstone_dust", 2]
        ]
    )

    voidling_golem("minecraft:end_stone", 3, 8,
        [
            ["gtceu:ender_pearl_dust", 2],
            ["minecraft:ender_pearl", 6]
        ]
    )

    voidling_golem("minecraft:end_stone", 10, 20,
        [
            ["kubejs:purple_ore_jelly", 1],
        ]
    )

    ore_jelly_proc(["plutonium", "chromite", "uraninite"], "purple")

   

});
