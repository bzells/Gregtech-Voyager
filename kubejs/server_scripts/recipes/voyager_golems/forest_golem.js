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

    function forest_golem(golem_block, golem_level, time, outputs)
    {
        golemProduction("voyager_golems:forest_golem", golem_block, golem_level, time, outputs);
    }

    const logs = ["oak", "spruce", "dark_oak", "acacia", "birch", "mangrove", "cherry", "jungle"]
    const magic_logs = ["blue", "red", "purple", "green"]

    magic_logs.forEach(color =>{
         forest_golem(`ars_nouveau:${color}_archwood_log`, 5, 10,
                [
                    [`ars_nouveau:${color}_archwood_log`, 16],
                    ["ars_nouveau:sourceberry_bush", 4]

                ]
            )
    })

    logs.forEach(log_string => {
        const log_block = `minecraft:${log_string}_log`
        const sapling_block = `minecraft:${log_string}_sapling`
        if(log_string == "dark_oak")
        {
            forest_golem(log_block, 2, 10,
                [
                    [log_block, 8],
                    [sapling_block, 2],
                    ["minecraft:apple", 4]

                ]
            )
        }
        else if(log_string == "mangrove")
        {
            forest_golem(log_block, 1, 10,
                [
                    [log_block, 8],
                    ["minecraft:mangrove_propagule", 2],

                ]
            )
        }
        else
        {
            forest_golem(log_block, 1, 10,
                [
                    [log_block, 8],
                    [sapling_block, 2]

                ]
            )
        }
        
    });


        // event.forEachRecipe(
        //     // @ts-ignore
        //     { type: "minecraft:crafting_shapeless", input: "#minecraft:logs", output: "#minecraft:planks" },
        //     (/** @type {{ originalRecipeIngredients: any; originalRecipeResult: any; getId: () => any; }} */ r) => {
        //         let outputIS = r.originalRecipeResult;
        //         let [mod, logtype] = outputIS.id.split(":");

        //         forest_golem(
        //             `minecraft:oak_log`, 1, 10,
        //             [
        //                 [`${mod}:${logtype.split("_")[0]}_log`, 8]
        //                 // [`${mod}:${logtype.split("_")[0]}_sapling`, 1]
        //             ]
        //         );

        //         // @ts-ignore
                
        //     }
        // )


});
