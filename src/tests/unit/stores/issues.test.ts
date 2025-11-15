import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useIssuesStore } from '../../../stores/issues'
import type { Priority } from '../../../types/issue'



beforeEach(() => {
  setActivePinia(createPinia())
})

describe('issues store', () => {
  it('should add a new issue to the list', () => {
    const store = useIssuesStore() // test icin store olustur

    expect(store.issues.length).toBe(0)

    const payload: { title: string; priority: Priority } = {
      title: 'Test issue',
      priority: 'high'
    }


    //CREATE ISSUE:
    store.createIssue(payload) // payload i ekle

    expect(store.issues.length).toBe(1) // listenin bir arttigini kontrol et

    //yeni eklenen issue’yu al ve title’ı ve priority'yi kontrol et
    const newIssue = store.issues[0]!
    
    expect(newIssue.title).toBe('Test issue')
    expect(newIssue.priority).toBe('high')
    
    //id ve createdAt kontrolüne geçiyoruz.: sadece var mi diye bakiyoruz
    expect(newIssue.id).toBeDefined()
    expect(newIssue.createdAt).toBeDefined()



  })

  //DELETE ISSUE:
  it('should delete an existing issue', () => {
        const store = useIssuesStore() // delete icin gene bagimisz bir store olusturduk
        store.createIssue({
            title: 'To be deleted',
            priority: 'low' as const
        })
        const id = store.issues[0]!.id
        store.deleteIssue(id)
        expect(store.issues.length).toBe(0) // delete den sonra gene 0 olmali
  })

  //UPDATE ISSUE:
  it('should update an existing issue', () => {
    const store = useIssuesStore()
    store.createIssue({
      title: 'To be updated',
      priority: 'low' as const
    })
    const newIssue = store.issues[0]!
    store.updateIssue({id: newIssue.id, title:"Is updated", priority:"high", status:"done"})
    
    const updatedIssue = store.issues[0]!
    expect(updatedIssue.title).toBe('Is updated')
    expect(updatedIssue.priority).toBe('high') // bu zaten yanlış yazılmıştı
    expect(updatedIssue.status).toBe('done')
  })
})
