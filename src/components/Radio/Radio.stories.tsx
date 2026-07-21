import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'

import { Radio } from './Radio'

const meta = {
  title: 'Components/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    size: { control: 'radio', options: ['sm', 'md'] },
    name: { table: { disable: true } },
    onChange: { table: { disable: true } },
  },
  args: {
    name: 'radio-example',
    value: 'option-1',
    label: 'Label',
  },
} satisfies Meta<typeof Radio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Selected: Story = {
  args: {
    defaultChecked: true,
  },
}

export const WithLabel: Story = {
  args: {
    label: 'Notify me by email',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const DisabledSelected: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
  },
}

export const Required: Story = {
  args: {
    required: true,
  },
}

function RadioGroupDemo() {
  const [selected, setSelected] = useState('professional')

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="sr-only">Plan</legend>
      <Radio
        name="plan"
        value="basic"
        label="Basic"
        checked={selected === 'basic'}
        onChange={(event) => setSelected(event.target.value)}
      />
      <Radio
        name="plan"
        value="professional"
        label="Professional"
        checked={selected === 'professional'}
        onChange={(event) => setSelected(event.target.value)}
      />
      <Radio
        name="plan"
        value="enterprise"
        label="Enterprise"
        checked={selected === 'enterprise'}
        onChange={(event) => setSelected(event.target.value)}
      />
      <Radio
        name="plan"
        value="legacy"
        label="Legacy (unavailable)"
        disabled
        checked={false}
      />
    </fieldset>
  )
}

export const RadioGroup: Story = {
  render: () => <RadioGroupDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const basic = canvas.getByRole('radio', { name: 'Basic' })
    const professional = canvas.getByRole('radio', { name: 'Professional' })
    const enterprise = canvas.getByRole('radio', { name: 'Enterprise' })
    const legacy = canvas.getByRole('radio', { name: 'Legacy (unavailable)' })

    await expect(professional).toBeChecked()

    await userEvent.tab()
    await expect(basic).toHaveFocus()

    await userEvent.keyboard(' ')
    await expect(basic).toBeChecked()
    await expect(professional).not.toBeChecked()

    await userEvent.click(enterprise)
    await expect(enterprise).toBeChecked()
    await expect(basic).not.toBeChecked()

    await expect(legacy).toBeDisabled()
    await userEvent.click(legacy)
    await expect(legacy).not.toBeChecked()
  },
}
