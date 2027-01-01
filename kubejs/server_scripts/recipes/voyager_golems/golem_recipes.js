ServerEvents.recipes((event) => {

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

    event.shaped(
        Item.of("voyager_golems:forest_golem", 1), // arg 1: output
        [
            "AAA",
            "ABA", // arg 2: the shape (array of strings)
            "AAA"
        ],
        {
            A: "twilightforest:canopy_sapling",
            B: "bhc:red_heart", //arg 3: the mapping object
        }
    )

    event.shaped(
        Item.of("voyager_golems:forest_golem", 1), // arg 1: output
        [
            "AAA",
            "ABA", // arg 2: the shape (array of strings)
            "AAA"
        ],
        {
            A: "botania:livingwood",
            B: "bhc:red_heart", //arg 3: the mapping object
        }
    )

    event.shaped(
        Item.of("voyager_golems:spring_golem", 1), // arg 1: output
        [
            "AAA",
            "ABA", // arg 2: the shape (array of strings)
            "AAA"
        ],
        {
            A: "#minecraft:flowers",
            B: "bhc:red_heart", //arg 3: the mapping object
        }
    )

    event.shaped(
        Item.of("voyager_golems:gem_golem", 1), // arg 1: output
        [
            "ACA",
            "CBC", // arg 2: the shape (array of strings)
            "C C"
        ],
        {
            A: "gtceu:exquisite_opal_gem",
            B: "voyager_golems:rocky_golem", //arg 3: the mapping object
            C: "kubejs:small_cavern_shard"
        }
    )

    event.shaped(
        Item.of("voyager_golems:ore_golem", 1), // arg 1: output
        [
            "ACA",
            "CBC", // arg 2: the shape (array of strings)
            "CCC"
        ],
        {
            A: "gtceu:exquisite_diamond_gem",
            B: "voyager_golems:rocky_golem", //arg 3: the mapping object
            C: "kubejs:small_cavern_shard"
        }
    )

    event.recipes.gtceu.forming_press("kubejs:hellish_golem")
    .itemInputs("kubejs:hellish_heart", "voyager_golems:rocky_golem", "8x minecraft:netherrack")
    .itemOutputs("voyager_golems:hellish_golem")
    .EUt(30)
    .duration(100)

    event.recipes.gtceu.forming_press("kubejs:voidling_golem")
    .itemInputs("kubejs:voidling_heart", "voyager_golems:hellish_golem", "8x minecraft:end_stone")
    .itemOutputs("voyager_golems:voidling_golem")
    .EUt(480)
    .duration(100)

    event.recipes.ars_nouveau.enchanting_apparatus(
        ["ars_nouveau:experience_gem", "ars_nouveau:experience_gem", "ars_nouveau:experience_gem", "ars_nouveau:experience_gem", "ars_nouveau:experience_gem"], // input items
        "kubejs:enchanted_gold_shard", // reagent
        "voyager_golems:xp_star", // output
        1000, // source cost
        true // keep nbt of reagent, think like a smithing recipe
    )

    event.recipes.ars_nouveau.enchanting_apparatus(
        ["minecraft:blaze_rod", "minecraft:ancient_debris", "minecraft:lava_bucket", "minecraft:magma_block"], // input items
        "bhc:yellow_heart", // reagent
        "kubejs:hellish_heart", // output
        1000, // source cost
        true // keep nbt of reagent, think like a smithing recipe
    )

    event.recipes.ars_nouveau.enchanting_apparatus(
        ["minecraft:ender_pearl", "minecraft:shulker_shell", "botania:ender_air_bottle", "minecraft:end_stone"], // input items
        "bhc:yellow_heart", // reagent
        "kubejs:voidling_heart", // output
        1000, // source cost
        true // keep nbt of reagent, think like a smithing recipe
    )

    event.recipes.gtceu.chemical_reactor("kubejs:hellish_heart")
    .itemInputs("2x minecraft:ancient_debris", "bhc:yellow_heart")
    .inputFluids("minecraft:lava 1000", "gtceu:blaze 288")
    .itemOutputs("kubejs:hellish_heart")
    .EUt(480)
    .duration(100)

    event.recipes.gtceu.chemical_reactor("kubejs:voidling_heart")
    .itemInputs("16x minecraft:shulker_shell", "bhc:yellow_heart")
    .inputFluids("gtceu:ender_air 1000")
    .itemOutputs("kubejs:voidling_heart")
    .EUt(1920)
    .duration(100)

    event.recipes.gtceu.chemical_reactor("kubejs:petro_golem")
    .itemInputs("gtceu:mv_pump", "bhc:yellow_heart")
    .inputFluids("gtceu:oil 8000", "kubejs:elixir 250")
    .itemOutputs("voyager_golems:petro_golem")
    .EUt(120)
    .duration(100)


});
