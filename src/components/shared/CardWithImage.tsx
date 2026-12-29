import * as React from 'react'
import Card from '@mui/material/Card'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import { Box, CardActionArea, Chip } from '@mui/material'
import Image from 'next/image'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Link from 'next/link'

export interface CriteriaCardProps {
  title: string
  cardImage: string
  cardHeader: string
  cardSubheader?: string
  description: string
  pathname: string
  maxWidth: number
  imageWidth: string
  buttonTitle?: string // optional as has default
  notForCertification?: boolean // grays the card out, adds a "Not for certification" label and removes the link
}

const CriteriaCard = ({
  title,
  cardImage,
  cardHeader,
  cardSubheader,
  description,
  pathname,
  maxWidth,
  imageWidth,
  buttonTitle,
  notForCertification = false,
}: CriteriaCardProps) => {
  const isExternalLink: boolean = pathname.startsWith('http')
  const defaultButtonTitle: string = buttonTitle ?? 'GO'

  const content = (
    // Grayed out when not for certification
    <Box sx={notForCertification ? { opacity: 0.6, filter: 'grayscale(1)' } : undefined}>
      <CardMedia title={title}>
        <Image style={{ width: imageWidth, height: 'auto' }} src={cardImage} alt={title} />
      </CardMedia>
      <Box minHeight={'150px'} sx={{ paddingX: 2, pt: 2 }}>
        <Typography variant="h4" component="h2" color="default">
          <strong>{cardHeader}</strong>
        </Typography>
        <Typography variant="body2" color="default">
          {cardSubheader}
        </Typography>
        {notForCertification && <Chip label="Not for certification" size="small" variant="outlined" sx={{ mt: 1 }} />}
        <Typography variant="body1" color="default" sx={{ paddingTop: 2 }}>
          {description}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', paddingX: 2, paddingY: 2 }}>
        <Typography sx={{ marginRight: 1 }} color={notForCertification ? 'text.secondary' : 'secondary'}>
          {defaultButtonTitle}
        </Typography>
        {!notForCertification && <ArrowForwardIcon fontSize="small" color="secondary" />}
      </Box>
    </Box>
  )

  const cardSx = {
    height: '100%',
    maxWidth: maxWidth,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  }

  // Not for certification: a plain card, not a link, with no hover effect
  if (notForCertification) {
    return (
      <Box sx={{ display: 'flex', maxWidth: maxWidth }} aria-disabled="true">
        <Card sx={cardSx} id="criteria">
          {content}
        </Card>
      </Box>
    )
  }

  return (
    <Box
      sx={{
        display: 'flex',
        transition: 'transform 0.15s ease-in-out',
        '&:hover': {
          transform: 'scale3d(1.05, 1.05, 1)',
          boxShadow: '0px 0px 16px 8px rgba(0,0,0,0.1)',
        },
      }}
    >
      <CardActionArea sx={{ maxWidth: maxWidth }} aria-label="button">
        <Card sx={cardSx} id="criteria">
          <Link
            href={pathname}
            target={isExternalLink ? '_blank' : undefined}
            rel={isExternalLink ? 'noopener noreferrer' : undefined}
            style={{ color: 'black', textDecoration: 'none' }}
          >
            {content}
          </Link>
        </Card>
      </CardActionArea>
    </Box>
  )
}

export default CriteriaCard
