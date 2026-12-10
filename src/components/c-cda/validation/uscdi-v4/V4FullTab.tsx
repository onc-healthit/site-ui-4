import { Container } from '@mui/material'
import V4ValidatorForm from '../ValidatorForm'
import { postToValidatorV4 } from '../actions'
import { getCriteriaOptions } from '../criteriaOptions'

export default async function V4FullTab() {
  const senderGitHubUrl = process.env.NEXT_PUBLIC_CCDA_VALIDATOR_CURES_USCDIV4_SENDER_URL || ''
  const receiverGitHubUrl = process.env.NEXT_PUBLIC_CCDA_VALIDATOR_CURES_USCDIV4_RECEIVER_URL || ''
  const senderCriteriaOptions = await getCriteriaOptions(senderGitHubUrl)
  const receiverCriteriaOptions = await getCriteriaOptions(receiverGitHubUrl)
  const downloadAllScenariosUrl = process.env.NEXT_PUBLIC_CCDA_VALIDATOR_TEST_DATA_DOWNLOAD || ''
  const validatorVersion = 'V4'
  return (
    <Container>
      <V4ValidatorForm
        senderCriteriaOptions={senderCriteriaOptions}
        receiverCriteriaOptions={receiverCriteriaOptions}
        downloadAllScenariosUrl={downloadAllScenariosUrl}
        formAction={postToValidatorV4}
        version={validatorVersion}
      />
    </Container>
  )
}
