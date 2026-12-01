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

function knight_golem(golem_block, golem_level, time, outputs)
{
    golemProduction("voyager_golems:knight_golem", golem_block, golem_level, time, outputs);
}

    knight_golem("minecraft:zombie_head", 1, 10,
        [
            ["minecraft:rotten_flesh", 3],
            ["minecraft:iron_ingot", 1],
            ["ars_nouveau:experience_gem", 1]
        ]
    )

    knight_golem("tconstruct:spider_head", 8, 3,
        [
            ["minecraft:string", 1],
            ["ars_nouveau:experience_gem", 1]
        ]
    )

    knight_golem("minecraft:skeleton_skull", 5, 10,
        [
            ["minecraft:bone", 3],
            ["minecraft:arrow", 1],
            ["ars_nouveau:experience_gem", 2]
        ]
    )

    knight_golem("minecraft:creeper_head", 10, 10,
        [
            ["minecraft:gunpowder", 3],
            ["ars_nouveau:experience_gem", 2]
        ]
    )

    knight_golem("minecraft:piglin_head", 10, 10,
        [
            ["minecraft:gold_ingot", 2],
            ["ars_nouveau:experience_gem", 2]
        ]
    )

    knight_golem("tconstruct:enderman_head", 15, 15,
        [
            ["minecraft:ender_pearl", 2],
            ["gtceu:ender_pearl_dust", 2],
            ["ars_nouveau:experience_gem", 2]
        ]
    )

    knight_golem("minecraft:player_head", 15, 5,
        [
            ["ars_nouveau:greater_experience_gem", 8]
        ]
    )

    knight_golem("tconstruct:drowned_head", 20, 15,
        [
            ["minecraft:nautilus_shell", 1],
            ["minecraft:prismarine_shard", 3],
            ["minecraft:prismarine_crystals", 2],
            ["minecraft:copper_ingot", 12],
            ["ars_nouveau:experience_gem", 2]
        ]
    )

    knight_golem("tconstruct:blaze_head", 20, 30,
        [
            ["minecraft:ghast_tear", 3],
            ["minecraft:gunpowder", 3],
            ["ars_nouveau:experience_gem", 2]
        ]
    )

    knight_golem("minecraft:slime_block", 10, 20,
        [
            ["minecraft:slime_ball", 8],
            ["gtceu:small_nickel_dust", 3],
            ["ars_nouveau:experience_gem", 2]
        ]
    )




});
