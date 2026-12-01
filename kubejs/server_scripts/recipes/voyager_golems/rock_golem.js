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

function rocky_golem(golem_block, golem_level, time, outputs)
{
    golemProduction("voyager_golems:rocky_golem", golem_block, golem_level, time, outputs);
}

    rocky_golem("minecraft:cobblestone", 1, 5, 
            [
                ["gtceu:stone_dust", 3]
            ]
        );

    rocky_golem("minecraft:gravel", 2, 5, 
            [
                ["minecraft:gravel", 2],
                ["minecraft:flint", 1]
            ]
        );

    rocky_golem("minecraft:sand", 2, 5, 
            [
                ["minecraft:sand", 2],
                ["gtceu:quartz_sand_dust", 1]
            ]
        );

    rocky_golem("minecraft:dirt", 1, 5, 
            [
                ["minecraft:dirt", 2],
                ["minecraft:rooted_dirt", 1],
                ["minecraft:coarse_dirt", 1]
            ]
        );

    rocky_golem("minecraft:clay", 4, 8, 
            [
                ["gtceu:clay_dust", 5],
            ]
        );

    rocky_golem("minecraft:calcite", 5, 10, 
            [
                ["minecraft:calcite", 2],
                ["gtceu:calcite_dust", 1]
            ]
        );

    rocky_golem("minecraft:dripstone_block", 5, 3, 
            [
                ["minecraft:dripstone_block", 2]
            ]
        );

    rocky_golem("minecraft:diorite", 5, 3, 
            [
                ["minecraft:diorite", 2],
                ["gtceu:diorite_dust", 3]
            ]
        );

    rocky_golem("minecraft:granite", 5, 3, 
            [
                ["minecraft:granite", 2],
                ["gtceu:granite_dust", 3]
            ]
        );

    rocky_golem("minecraft:andesite", 5, 3, 
            [
                ["minecraft:andesite", 2],
                ["gtceu:andesite_dust", 3]
            ]
        );

    rocky_golem("minecraft:obsidian", 10, 16, 
            [
                ["minecraft:obsidian", 2],
                ["gtceu:obsidian_dust", 3]
            ]
        );

    rocky_golem("minecraft:cobbled_deepslate", 15, 8, 
            [
                ["minecraft:cobbled_deepslate", 2],
                ["gtceu:deepslate_dust", 3],
                ["gtceu:biotite_dust", 2]
            ]
        );

    rocky_golem("gtceu:red_granite", 15, 8, 
            [
                ["gtceu:red_granite", 2],
                ["gtceu:granite_red_dust", 3]
            ]
        );

    rocky_golem("minecraft:bricks", 6, 10, 
        [
            ["gtceu:gypsum_dust", 2],
        ]
    );

    rocky_golem("gtceu:cupronickel_coil_block", 25, 30, 
        [
            ["gtceu:mica_dust", 2],
        ]
    );
    rocky_golem("minecraft:sculk", 25, 360, 
        [
            ["kubejs:small_cavern_shard", 1],
        ]
    );
    rocky_golem("minecraft:sculk", 25, 10, 
        [
            ["minecraft:sculk", 2], // tdl make sculk good for something
            ["gtceu:sculk_dust", 5]
        ]
    );

    event.shaped(
        Item.of("voyager_golems:rocky_golem", 1), // arg 1: output
        [
            "AAA",
            "ABA", // arg 2: the shape (array of strings)
            "AAA"
        ],
        {
            A: "minecraft:cobblestone",
            B: "bhc:red_heart", //arg 3: the mapping object
        }
    )

});
