ServerEvents.recipes((event) => {
    event.remove({output: "explorerscompass:explorerscompass"})
    event.recipes.ars_nouveau.enchanting_apparatus(
        ["gtceu:source_lens", "#minecraft:saplings", "#minecraft:saplings", "#minecraft:saplings", "#minecraft:saplings", "gtceu:steel_screw", "gtceu:steel_screw"], // input items
        "minecraft:compass", // reagent
        "naturescompass:naturescompass", // output
        2000, // source cost
        true // keep nbt of reagent, think like a smithing recipe
    )

    event.recipes.ars_nouveau.enchanting_apparatus(
        ["gtceu:source_lens", "minecraft:sculk", "gtceu:steel_screw", "gtceu:steel_screw"], // input items
        "naturescompass:naturescompass", // reagent
        "explorerscompass:explorerscompass", // output
        8000, // source cost
        true // keep nbt of reagent, think like a smithing recipe
    )
})
