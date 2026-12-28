import DefaultTheme from 'vitepress/theme'
import { injectSpeedInsights } from '@vercel/speed-insights'
import './custom.css'

injectSpeedInsights()

export default DefaultTheme
