import { type SchemaTypeDefinition } from 'sanity'

import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'
import { seoType } from "./seoType";
import { pageType } from "./pageType";
import { pageBuilderType } from "./pageBuilderType";
import { faqType } from "./faqType";
import { faqsType } from "./blocks/faqsType";
import { featuresType } from "./blocks/featuresType";
import { heroType } from "./blocks/heroType";
import { splitImageType } from "./blocks/splitImageType";
import { richTextType } from "./blocks/richTextType";
import { siteSettingsType } from "./siteSettingsType";
import { redirectType } from "./redirectType";
import { socialType } from './socialType';
import { youtubeEmbed } from './blocks/youtubeEmbed';
import { htmlBlock } from './blocks/htmlBlock';
import { resourceType } from "./resourceType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    categoryType,
    postType,
    authorType,
    seoType,
    pageType,
    pageBuilderType,
    faqType,
    faqsType,
    featuresType,
    heroType,
    splitImageType,
    richTextType,
    siteSettingsType,
    redirectType,
    socialType,
    youtubeEmbed,
    htmlBlock,
    resourceType,
  ],
}
