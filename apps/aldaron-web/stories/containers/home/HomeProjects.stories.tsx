import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import HomeProjectsComponent from '@/containers/home/projects/HomeProjects';

import { PROJECT_FIXTURES } from '../project/projects.fixtures';

const meta = {
  title: 'Containers/Home/HomeProjects',
  component: HomeProjectsComponent,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: { projects: PROJECT_FIXTURES.slice(0, 3) },
} satisfies Meta<typeof HomeProjectsComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
