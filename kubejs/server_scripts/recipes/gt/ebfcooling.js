ServerEvents.recipes((event) => {
    event.remove({ type: "minecraft:smelting", output: "gtceu:fluxed_electrum_ingot" })
    event.remove({ type: "minecraft:smelting", output: "gtceu:fluxed_cobalt_electrum_ingot" })
    event.remove({ output: "gtceu:hot_tungsten_steel_ingot" })

    /**
     *
     * @param {*} input
     * @param {*} ebfduration
     * @param {*} ebfeut
     * @param {*} ebftemp
     * @param {*} blastfluid
     * @param {*} helpertier
     * @param {*} do_helium_cooling
     */
    function ebf_recipe(input, ebfduration, ebfeut, ebftemp, blastfluid, helpertier, do_helium_cooling) {
        event.remove({ type: "gtceu:electric_blast_furnace", output: `gtceu:hot_${input}_ingot` })
        event.remove({ type: "gtceu:electric_blast_furnace", output: `gtceu:${input}_ingot` })
        event.remove({ type: "gtceu:vacuum_freezer", output: `gtceu:${input}_ingot` })
        event.recipes.gtceu
            .electric_blast_furnace("kubejs:hot_" + input)
            .itemInputs("gtceu:" + input + "_dust")
            .itemOutputs("gtceu:hot_" + input + "_ingot")
            .circuit(1)
            .duration(ebfduration)
            .EUt(ebfeut)
            .blastFurnaceTemp(ebftemp)

        event.recipes.gtceu
            .electric_blast_furnace("kubejs:hot_" + input + "_fluid")
            .itemInputs("gtceu:" + input + "_dust")
            .inputFluids(blastfluid + " 100")
            .itemOutputs("gtceu:hot_" + input + "_ingot")
            .circuit(2)
            .duration(ebfduration * 0.67)
            .EUt(ebfeut)
            .blastFurnaceTemp(ebftemp)

        if (!do_helium_cooling) {
            event.recipes.gtceu
                .vacuum_freezer("kubejs:" + input + "_cooling")
                .itemInputs("gtceu:hot_" + input + "_ingot")
                .itemOutputs('#forge:ingots/'+input)
                .duration(20 * 6)
                .EUt(ebfeut / 4)
        } else {
            event.recipes.gtceu
                .vacuum_freezer("kubejs:" + input + "_cooling")
                .itemInputs("gtceu:hot_" + input + "_ingot")
                .itemOutputs('#forge:ingots/'+input)
                .inputFluids("gtceu:liquid_helium 500")
                .outputFluids("gtceu:helium 250")
                .duration(ebfduration / 10)
                .EUt(ebfeut / 4)
        }
    }

    function ebf_recipe_hot_ingot(input, ebfduration, ebfeut, ebftemp, blastfluid, do_helium_cooling) {
        event.remove({ type: "gtceu:electric_blast_furnace", output: `gtceu:hot_${input}_ingot` })
        event.remove({ type: "gtceu:electric_blast_furnace", output: `gtceu:${input}_ingot` })
        event.remove({ type: "gtceu:vacuum_freezer", output: `gtceu:${input}_ingot` })
        event.recipes.gtceu
            .electric_blast_furnace("kubejs:hot_" + input)
            .itemInputs("gtceu:" + input + "_dust")
            .itemOutputs("gtceu:hot_" + input + "_ingot")
            .circuit(1)
            .duration(ebfduration)
            .EUt(ebfeut)
            .blastFurnaceTemp(ebftemp)

        event.recipes.gtceu
            .electric_blast_furnace("kubejs:hot_" + input + "_fluid")
            .itemInputs("gtceu:" + input + "_dust")
            .inputFluids(blastfluid + " 100")
            .itemOutputs("gtceu:hot_" + input + "_ingot")
            .circuit(2)
            .duration(ebfduration * 0.67)
            .EUt(ebfeut)
            .blastFurnaceTemp(ebftemp)

        if (!do_helium_cooling) {
            event.recipes.gtceu
                .vacuum_freezer("kubejs:" + input + "_cooling")
                .itemInputs("gtceu:hot_" + input + "_ingot")
                .itemOutputs('#forge:ingots/'+input)
                .duration(20 * 6)
                .EUt(ebfeut / 4)
        } else {
            event.recipes.gtceu
                .vacuum_freezer("kubejs:" + input + "_cooling")
                .itemInputs("gtceu:hot_" + input + "_ingot")
                .itemOutputs('#forge:ingots/'+input)
                .inputFluids("gtceu:liquid_helium 500")
                .outputFluids("gtceu:helium 250")
                .duration(ebfduration / 10)
                .EUt(ebfeut / 4)
        }
    }


    function ebf_recipe_ingot(input, ebfduration, ebfeut, ebftemp, blastfluid) {
        event.remove({ type: "gtceu:electric_blast_furnace", output: `gtceu:${input}_ingot` })
        event.recipes.gtceu
            .electric_blast_furnace("kubejs:" + input)
            .itemInputs("gtceu:" + input + "_dust")
            .itemOutputs('#forge:ingots/'+input)
            .circuit(1)
            .duration(ebfduration)
            .EUt(ebfeut)
            .blastFurnaceTemp(ebftemp)

        event.recipes.gtceu
            .electric_blast_furnace("kubejs:" + input + "_fluid")
            .itemInputs("gtceu:" + input + "_dust")
            .inputFluids(blastfluid + " 1000")
            .itemOutputs('#forge:ingots/'+input)
            .circuit(2)
            .duration(ebfduration * 0.67)
            .EUt(ebfeut)
            .blastFurnaceTemp(ebftemp)


    }
    // if someone wants to PR and clean this code using the new function, please do 😂

    ebf_recipe_ingot("pearlic_steel", 20 * 60, 120, 1800, 'gtceu:oxygen')
    ebf_recipe_ingot("pink_steel", 20 * 120, 120, 1800, 'gtceu:oxygen', false)
    ebf_recipe_ingot("energetic_alloy", 20 * 120, 120, 2700, 'gtceu:oxygen', false)
    ebf_recipe_hot_ingot("energetic_pearlic_alloy", 20 * 120, 480, 3600, 'gtceu:oxygen', false)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:netherite")
        .itemInputs("gtceu:netherite_dust")
        .itemOutputs("minecraft:netherite_ingot")
        .duration(20 * 120) 
        .EUt(480)
        .circuit(1)
        .blastFurnaceTemp(2700)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:netherite_nitrogen")
        .itemInputs("gtceu:netherite_dust")
        .itemOutputs("minecraft:netherite_ingot")
        .inputFluids("gtceu:nitrogen 1000")
        .duration(20 * 120 * .66) 
        .EUt(480)
        .circuit(2)
        .blastFurnaceTemp(2700)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:everlasting_steak_ebf")
        .itemInputs("artifacts:everlasting_beef")
        .itemOutputs("artifacts:eternal_steak")
        .duration(1200 * 30) // 60 sec
        .EUt(256)
        .blastFurnaceTemp(2700)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:fluxed_electrum")
        .itemInputs("gtceu:fluxed_electrum_dust")
        .itemOutputs("gtceu:fluxed_electrum_ingot")
        .circuit(1)
        // .inputFluids("gtceu:nitrogen 1000")
        .duration(20 * 56)
        .EUt(120)
        .blastFurnaceTemp(1200)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:fluxed_electrum_c2")
        .itemInputs("gtceu:fluxed_electrum_dust")
        .itemOutputs("gtceu:fluxed_electrum_ingot")
        .circuit(2)
        .inputFluids("gtceu:nitrogen 1000")
        .duration(20 * 56 * 0.67)
        .EUt(120)
        .blastFurnaceTemp(1200)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:fluxed_cobalt_electrum")
        .itemInputs("gtceu:fluxed_cobalt_electrum_dust")
        .itemOutputs("gtceu:fluxed_cobalt_electrum_ingot")
        .circuit(1)
        .duration(20 * 66)
        .EUt(480)
        .blastFurnaceTemp(2000)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:fluxed_cobalt_electrum_ingot_c2")
        .itemInputs("gtceu:fluxed_cobalt_electrum_dust")
        .itemOutputs("gtceu:fluxed_cobalt_electrum_ingot")
        .circuit(2)
        .inputFluids("gtceu:nitrogen 1000")
        .duration(20 * 66 * 0.67)
        .EUt(480)
        .blastFurnaceTemp(2000)

    event.recipes.gtceu
        .chemical_bath("kubejs:black_bronze_cooling")
        .itemInputs("gtceu:hot_black_bronze_ingot")
        .itemOutputs("gtceu:black_bronze_ingot")
        .inputFluids("gtceu:distilled_water 100")
        .duration(20 * 6)
        .EUt(120)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:refined_fluxed_electrum")
        .itemInputs("2x kubejs:refined_fluxed_electrum_crystal")
        .itemOutputs("1x gtceu:hot_refined_fluxed_electrum_ingot")
        .inputFluids("kubejs:blasting_gas 100")
        .duration(20 * 50)
        .EUt(1925)
        .blastFurnaceTemp(3600)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:refined_fluxed_electrum_dust")
        .itemInputs("1x gtceu:refined_fluxed_electrum_dust")
        .itemOutputs("1x gtceu:hot_refined_fluxed_electrum_ingot")
        .circuit(1)
        .duration(20 * 50)
        .EUt(1925)
        .blastFurnaceTemp(3600)

    event.recipes.gtceu
        .electric_blast_furnace("kubejs:refined_fluxed_electrumdust_c2")
        .itemInputs("1x gtceu:refined_fluxed_electrum_dust")
        .itemOutputs("1x gtceu:hot_refined_fluxed_electrum_ingot")
        .inputFluids("kubejs:blasting_gas 100")
        .circuit(2)
        .duration(20 * 44)
        .EUt(1925)
        .blastFurnaceTemp(3600)

    event.recipes.gtceu
        .vacuum_freezer("kubejs:refined_fluxed_electrum_cooling")
        .itemInputs("gtceu:hot_refined_fluxed_electrum_ingot")
        .itemOutputs("gtceu:refined_fluxed_electrum_ingot")
        .duration(20 * 6)
        .EUt(120)

    ebf_recipe("tungsten_steel", 50 * 20, 1920, 4500, "gtceu:helium", "ev", false)
    ebf_recipe("desh", 64 * 20, 7680, 3600, "kubejs:blasting_gas", "hv", false)
    ebf_recipe("lunarium", 64 * 20, 7860, 4500, "kubejs:blasting_gas", "hv", false)
    ebf_recipe("titanite", 55 * 20, 8000, 5200, "kubejs:blasting_gas", "ev", true)
    ebf_recipe("titanite_alloy", 80 * 20, 8000, 5200, "gtceu:rocket_fuel", "ev", true)
    ebf_recipe("ostrum", 46 * 20, 7860, 4300, "kubejs:blasting_gas", "ev", true)
    ebf_recipe("calorite", 120 * 20, 7860 * 4, 5300, "gtceu:rocket_fuel", "iv", true)
    ebf_recipe("perfected_electrum", 200 * 20, 7860 * 4, 6100, "gtceu:rocket_fuel", "iv", true)
    ebf_recipe("industrial_perfected_electrum", 150 * 20, 7860 * 4, 7200, "gtceu:rocket_fuel", "iv", true)

    ebf_recipe_ingot("platinum", 40 * 20, 280, 1828, "gtceu:oxygen")
    ebf_recipe_ingot("enchanted_gold", 75 * 20, 120, 2200, "gtceu:oxygen")

    ebf_recipe("naquadah_alloy", 20 * 60, 30720, 7800, "gtceu:argon", "iv", false)
})
