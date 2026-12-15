import type { Class } from './models/Class'
import type { Creature } from './models/Creature'
import type { Hero } from './models/Hero'
import type { Level } from './models/Level'
import type { Skill } from './models/Skill'
import type { Spell } from './models/Spell'
import type { Terrain } from './models/Terrain'
import type { Town } from './models/Town'
import { defineStore } from 'pinia'
import { Spells } from './models/enums'

export interface StoreState {
  classes: Array<Class>
  creatures: Array<Creature>
  heroes: Array<Hero>
  skills: Array<Skill>
  levels: Array<Level>
  terrains: Array<Terrain>
  spells: Array<Spell>
  towns: Array<Town>

  isDataLoaded: boolean
}

export const useStore = defineStore('data', {
  state: (): StoreState => ({
    classes: [],
    creatures: [],
    heroes: [],
    skills: [],
    levels: [],
    terrains: [],
    spells: [],
    towns: [],

    isDataLoaded: false,
  }),
  getters: {
    attackPositiveEffects(): Array<Spell> {
      const attackPositiveEffectsIds = [
        Spells.Bless,
        Spells.Bloodlust,
        Spells.Frenzy,
        Spells.Prayer,
        Spells.Precision,
        Spells.Slayer,
      ]
      return this.spells.filter(spell => attackPositiveEffectsIds.includes(spell.id))
    },
    defensePositiveEffects(): Array<Spell> {
      const defensePositiveEffectsIds = [Spells.Shield, Spells.StoneSkin, Spells.AirShield]
      return this.spells.filter(spell => defensePositiveEffectsIds.includes(spell.id))
    },
    attackNegativeEffects(): Array<Spell> {
      const attackNegativeEffectsIds = [Spells.Curse, Spells.Weakness, Spells.DisruptingRay]
      return this.spells.filter(spell => attackNegativeEffectsIds.includes(spell.id))
    },
  },
  actions: {
    loadData(locale = 'en') {
      const tables: Array<Exclude<keyof StoreState, 'isDataLoaded'>> = [
        'classes',
        'creatures',
        'heroes',
        'skills',
        'levels',
        'terrains',
        'spells',
        'towns',
      ]

      // dynamic load data modules
      const promises = tables.map(async (table: Exclude<keyof StoreState, 'isDataLoaded'>) => {
        // load original data if this not exist in store
        if (!this[table].length || locale === 'en') {
          const originalData = await import(`./assets/database/${table}.ts`)
          this[table] = originalData[table]
        }
        if (locale === 'en') return

        // load translation data
        const data = await import(`./assets/database/locales/${locale}/${table}.ts`)
        this[table] = this[table].map((tableData: Record<string, unknown>, index: number) => {
          return {
            ...tableData,
            ...data[table][index],
          }
        })
      })
      Promise.all(promises).then(() => (this.isDataLoaded = true))
    },
  },
})
