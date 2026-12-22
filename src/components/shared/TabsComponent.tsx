'use client'
import eventTrack from '@/services/analytics'
import palette from '@/styles/palette'
import { Box, Container, Tabs, Tab } from '@mui/material'
import * as React from 'react'
import { useEffect } from 'react'

export type TabInputs = {
  tabName: string // also matched against the URL slug to pick the tab
  tabLabel?: React.ReactNode // shown instead of tabName when set
  disabled?: boolean // shown but can't be selected, by click or by URL
  tabIndex: number
  tabPanel: React.ReactNode
}

export interface TabsProps {
  selectedTab: string
  tabs: TabInputs[]
  variant?: 'scrollable' | 'standard' | 'fullWidth'
}

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

const TabsComponent = ({ selectedTab, tabs, variant }: TabsProps) => {
  const [value, setValue] = React.useState(0)
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue)
    const h1Element = document.querySelector('h1')
    const pageTitle = h1Element?.textContent || 'Unknown Title'
    const { tabName, tabIndex } = tabs[newValue]
    eventTrack(`Click on ${tabName} Tab`, pageTitle, `Index: ${tabIndex}`)
  }

  useEffect(() => {
    if (selectedTab !== '') {
      const selectedTabIndex = tabs.filter((c) => c.tabName === selectedTab && !c.disabled)
      if (selectedTabIndex.length > 0) setValue(selectedTabIndex[0].tabIndex)
    }
  }, [selectedTab, tabs])

  function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index } = props

    return <div>{value === index && <>{children}</>}</div>
  }

  return (
    <>
      <Box sx={{ width: '100%', backgroundColor: palette.primary }}>
        <Container>
          <Tabs
            variant={variant || 'fullWidth'}
            scrollButtons="auto"
            value={value}
            onChange={handleTabChange}
            indicatorColor="secondary"
            TabIndicatorProps={{
              sx: {
                bgcolor: palette.secondaryLight,
                height: '8px',
              },
            }}
            sx={{
              '& .MuiTabs-scrollButtons': {
                color: 'white', // Change scroll arrow color to white
              },
            }}
          >
            {tabs.map((tab) => (
              <Tab
                label={tab.tabLabel ?? tab.tabName}
                key={tab.tabIndex}
                disabled={tab.disabled}
                // The default disabled color is dark, which can't be seen on the dark tab bar
                sx={{ '&.Mui-disabled': { color: 'rgba(255, 255, 255, 0.5)' } }}
              />
            ))}
          </Tabs>
        </Container>
      </Box>
      {tabs.map((tab) => (
        <CustomTabPanel value={value} key={tab.tabIndex} index={tab.tabIndex}>
          {tab.tabPanel}
        </CustomTabPanel>
      ))}
    </>
  )
}
export default TabsComponent
