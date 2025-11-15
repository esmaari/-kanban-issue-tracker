import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import IssueForm from '../../../components/IssueForm.vue'


describe('IssueForm', () => {
    it('emits saveIssue when form is valid and Save button is clicked', async () => {
        const wrapper = mount(IssueForm, {
            props: { isOpen: true }
        })

        const titleInput = wrapper.find('#title')
        const prioritySelect = wrapper.find('#priority')

        await titleInput.setValue('My new issue')
        await prioritySelect.setValue('high')

        const buttons = wrapper.findAll('button')
        await buttons[1]!.trigger('click')

        const emitted = wrapper.emitted()

        expect(emitted.saveIssue).toBeTruthy()
        expect(emitted.saveIssue!.length).toBe(1)

        const emittedSave = emitted.saveIssue as [any[]]
        expect(emittedSave[0][0]).toEqual({
        title: 'My new issue',
        priority: 'high'
        })




    })
})