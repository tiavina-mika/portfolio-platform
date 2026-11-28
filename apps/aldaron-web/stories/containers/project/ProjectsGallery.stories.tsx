import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import ProjectsGalleryComponent from '@/containers/project/ProjectsGallery';

import { PROJECT_FIXTURES } from './projects.fixtures';

const meta = {
  title: 'Containers/Project/ProjectsGallery',
  component: ProjectsGalleryComponent,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { projects: PROJECT_FIXTURES },
} satisfies Meta<typeof ProjectsGalleryComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProjectsGallery: Story = {};

export const OnePage: Story = { args: { projects: PROJECT_FIXTURES.slice(0, 3) } };

export const Empty: Story = { args: { projects: [] } };
