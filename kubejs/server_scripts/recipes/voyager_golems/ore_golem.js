ServerEvents.recipes((event) => {
    /**
     * Creates a golem production recipe.
     *
     * @param {string} golem_item - golem item ID 'voyager_golems:spring_golem'
     * @param {string} golem_block - required adjacent block ID 'minecraft:dirt'
     * @param {number} golem_level - golem level required
     * @param {number} time - production points/ticks required to complete the recipe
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

function ore_golem(golem_block, golem_level, time, outputs)
{
    golemProduction("voyager_golems:ore_golem", golem_block, golem_level, time, outputs);
}

const acids = ["hydrochloric_acid", "sulfuric_acid", "formic_acid", "phosphoric_acid"]
const white_ores = ["salt", "iron", "tin", "saltpeter"]
const black_ores = ["coal", "magnetite", "tetrahedrite", "vanadium_magnetite"]
const brown_ores = ["barite", "chalcopyrite", "pyrochlore", "sphalerite", "pyrolusite"]
const orange_ores = ["uraninite", "bastnasite", "bornite", "pentlandite"]
const pink_ores = ["lepidolite", "silver", "gold", "opal"]
const red_ores = ["redstone", "cinnabar", "pyrope", "realgar"]
const blue_ores = ["kyanite", "electrotine", "aluminium", "cobaltite"]
const green_ores = ["beryllium", "garnierite", "thorium"]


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

ore_jelly_proc(white_ores, "white")
ore_jelly_proc(black_ores, "black")
ore_jelly_proc(brown_ores, "brown")
ore_jelly_proc(orange_ores, "orange")
ore_jelly_proc(pink_ores, "pink")
ore_jelly_proc(red_ores, "red")
ore_jelly_proc(blue_ores, "blue")
ore_jelly_proc(green_ores, "green")

function ore_jelly_golem(level, block, color)
{
    ore_golem(block, level, 20,
    [
        [`kubejs:${color}_ore_jelly`, 1]
    ]
)
}

ore_jelly_golem(1, "minecraft:iron_block", "white")
ore_jelly_golem(1, "minecraft:coal_block", "black")


ore_jelly_golem(5, "gtceu:silver_block", "pink")
ore_jelly_golem(5, "gtceu:zinc_block", "brown")

ore_jelly_golem(10, "minecraft:redstone_block", "red")
ore_jelly_golem(20, "gtceu:uranium_block", "orange")
ore_jelly_golem(15, "gtceu:aluminium_block", "blue")
ore_jelly_golem(15, "gtceu:thorium_block", "green")

ore_golem("gtceu:enchanted_gold_block", 60, 60,
    [
        ["gtceu:raw_enchanted_gold", 1]
    ]
)

});
