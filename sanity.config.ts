import { visionTool } from '@sanity/vision'
import { apiVersion, dataset, projectId } from 'lib/sanity.api'
import { previewDocumentNode } from 'plugins/previewPane'
import { settingsPlugin, settingsStructure } from 'plugins/settings'
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { unsplashImageAsset } from 'sanity-plugin-asset-source-unsplash'
import blockContentType from 'schemas/blockContent'
import cardType from 'schemas/card'
import categoryType from 'schemas/category'
import deckType from 'schemas/deck'
import pathType from 'schemas/path'
import settingsType from 'schemas/settings'
import sourceType from 'schemas/source'

const schemaTypes = [
  pathType,
  deckType,
  categoryType,
  cardType,
  blockContentType,
  sourceType,
  settingsType,
]

const title = process.env.NEXT_PUBLIC_SANITY_PROJECT_TITLE || 'UX Academy'

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  title,
  schema: {
    types: schemaTypes,
  },
  plugins: [
    structureTool({
      structure: settingsStructure(settingsType),
      defaultDocumentNode: previewDocumentNode(),
    }),
    settingsPlugin({ type: settingsType.name }),
    unsplashImageAsset(),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
