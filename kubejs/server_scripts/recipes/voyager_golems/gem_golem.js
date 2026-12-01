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

function gem_golem(golem_block, golem_level, time, outputs)
{
    golemProduction("voyager_golems:gem_golem", golem_block, golem_level, time, outputs);
}

gem_golem("gtceu:topaz_block", 1, 10,
    [
        ["gtceu:topaz_gem", 2],
        ["gtceu:topaz_dust", 3]
    ]
)

gem_golem("gtceu:sapphire_block", 3, 10,
    [
        ["gtceu:sapphire_gem", 2],
        ["gtceu:sapphire_dust", 3]
    ]
)

gem_golem("minecraft:amethyst_block", 3, 10,
    [
        ["minecraft:amethyst", 2],
        ["gtceu:amethyst_dust", 3]
    ]
)

gem_golem("minecraft:emerald_block", 5, 20,
    [
        ["minecraft:emerald", 2],
        ["gtceu:emerald_dust", 3]
    ]
)

gem_golem("minecraft:lapis_block", 5, 20,
    [
        ["minecraft:lapis_lazuli", 2],
        ["gtceu:lapis_dust", 3]
    ]
)


gem_golem("gtceu:apatite_block", 5, 5,
    [
        ["gtceu:apatite_gem", 2],
        ["gtceu:apatite_dust", 3]
    ]
)


gem_golem("minecraft:diamond_block", 15, 45,
    [
        ["minecraft:diamond", 2],
        ["gtceu:diamond_dust", 3]
    ]
)

gem_golem("gtceu:ruby_block", 15, 30,
    [
        ["gtceu:ruby_gem", 2],
        ["gtceu:ruby_dust", 3]
    ]
)

gem_golem("gtceu:source_block", 15, 30,
    [
        ["gtceu:source_gem", 2],
        ["gtceu:source_dust", 3]
    ]
)

gem_golem("gtceu:opal_block", 25, 45,
    [
        ["gtceu:opal_gem", 1]
    ]
)

gem_golem("gtceu:opal_block", 50, 360,
    [
        ["kubejs:steinbecks_pearl", 1]
    ]
)

});
