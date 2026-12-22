import { Alert, AlertTitle, Box } from '@mui/material'
import React from 'react'

// HTI-5 removes (h)(1) and (h)(2) from the ONC Health IT Certification Program on Dec. 28, 2026.
// Their Direct test cases stay on the site read-only: they can be viewed, not run.

interface RetiredCriterionNoticeProps {
  criterion: string // e.g. '(h)(1)'
}

export const RetiredCriterionNotice = ({ criterion }: RetiredCriterionNoticeProps) => (
  <Alert severity="warning" sx={{ mb: 4 }}>
    <AlertTitle>Not for certification</AlertTitle>§ 170.315{criterion} is removed from the ONC Health IT Certification
    Program by HTI-5, effective December 28, 2026. These test cases are shown for reference only and cannot be run.
  </Alert>
)

// Shows its content grayed out with every button and input disabled. A disabled fieldset disables the native
// controls inside it, so they can't be used by mouse or keyboard, while screen readers can still read the text.
export const ReadOnly = ({ children }: { children: React.ReactNode }) => (
  <Box
    component="fieldset"
    disabled
    aria-disabled="true"
    sx={{ border: 0, m: 0, p: 0, minWidth: 0, opacity: 0.6, filter: 'grayscale(1)', pointerEvents: 'none' }}
  >
    {children}
  </Box>
)
