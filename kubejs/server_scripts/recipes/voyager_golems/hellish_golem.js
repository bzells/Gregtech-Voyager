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

function hellish_golem(golem_block, golem_level, time, outputs)
{
    golemProduction("voyager_golems:hellish_golem", golem_block, golem_level, time, outputs);
}

    hellish_golem("minecraft:netherrack", 1, 3,
        [
            ["gtceu:netherrack_dust", 3]
        ]
    )

    hellish_golem("minecraft:basalt", 3, 3,
        [
            ["minecraft:basalt", 3],
            ["gtceu:basalt_dust", 2]
        ]
    )

    hellish_golem("minecraft:blackstone", 3, 3,
        [
            ["minecraft:blackstone", 3],
            ["gtceu:blackstone_dust", 2]
        ]
    )

    hellish_golem("gtceu:raw_sulfur_block", 5, 5,
        [
            ["gtceu:sulfur_dust", 2],
            ["gtceu:carbon_dust", 1]
        ]
    )

    hellish_golem("minecraft:nether_wart_block", 8, 8,
        [
            ["minecraft:nether_wart", 1]
        ]
    )

    hellish_golem("minecraft:warped_stem", 10, 3,
        [
            ["minecraft:warped_stem", 3],
            ["minecraft:warped_fungus", 1]
        ]
    )

    hellish_golem("minecraft:crimson_stem", 10, 3,
        [
            ["minecraft:crimson_stem", 3],
            ["minecraft:crimson_fungus", 1]
        ]
    )

    hellish_golem("minecraft:shroomlight", 15, 5,
        [
            ["minecraft:shroomlight", 3],
            ["minecraft:crimson_stem", 3],
            ["minecraft:warped_stem", 3]
        ]
    )

    hellish_golem("minecraft:glowstone", 15, 8,
        [
            ["minecraft:glowstone_dust", 3],
        ]
    )

    hellish_golem("minecraft:quartz_block", 20, 8,
        [
            ["minecraft:quartz", 3],
            ["gtceu:nether_quartz_dust", 2]
        ]
    )

    hellish_golem("gtceu:certus_quartz_block", 20, 8,
        [
            ["gtceu:certus_quartz_gem", 3],
            ["gtceu:certus_quartz_dust", 2]
        ]
    )

    hellish_golem("minecraft:netherite_block", 35, 60,
        [
            ["kubejs:enchanted_gold_shard", 3],
            ["gtceu:gold_dust", 15]
        ]
    )



    


});
