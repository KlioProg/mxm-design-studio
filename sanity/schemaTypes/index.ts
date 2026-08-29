import { type SchemaTypeDefinition } from 'sanity'
import { project } from './project'
import { studioProfile } from './studioProfile'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [project, studioProfile],
}
