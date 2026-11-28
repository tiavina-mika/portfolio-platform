import { Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

import TextField from '@/components/form/fields/TextField';
import { PROJECT_SCREEN_FIELDS } from '@/constants/_domain/project.constants';

/**
 * What an Aldaron project delivered, as its card on the website shows it: the screens of each support,
 * the lead time and the price. A box left empty is left out of the card.
 */
const ProjectFormDeliveryFields = () => {
  const { t } = useTranslation(['cms', 'project']);

  return (
    <Stack spacing={2}>
      <div>
        <Typography variant="h6">{t('project:project.delivery.title')}</Typography>
        <Typography variant="body2">{t('project:project.delivery.helper')}</Typography>
      </div>
      {PROJECT_SCREEN_FIELDS.map(({ name, support }) => (
        <TextField
          fixedLabel
          fullWidth
          key={name}
          label={t('project:project.delivery.screens', { support: t(`cms:target.include.${support}`) })}
          name={name}
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          type="number"
          variant="outlined"
        />
      ))}
      <TextField
        fixedLabel
        fullWidth
        label={t('project:project.delivery.leadTimeWeeks')}
        name="leadTimeWeeks"
        slotProps={{ htmlInput: { min: 1, step: 1 } }}
        type="number"
        variant="outlined"
      />
      <TextField
        fixedLabel
        fullWidth
        label={t('project:project.delivery.price')}
        name="price"
        slotProps={{ htmlInput: { min: 0, step: 'any' } }}
        type="number"
        variant="outlined"
      />
    </Stack>
  );
};

export default ProjectFormDeliveryFields;
