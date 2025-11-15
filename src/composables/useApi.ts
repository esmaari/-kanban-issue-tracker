import { useAuthStore } from "../stores/auth"; // Çünkü oradan token'ı alacağız (login olunca store.token içinde tutuluyor)

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '' //base url"zi aliyoruz ama su an bos

export function useApi() { // Bu bir "composable" — yani farklı componentlerde veya storelarda çağrılabilecek bir yardımcı fonksiyon.

    const auth = useAuthStore()

    async function request(path: string, options: RequestInit = {}) { // tüm isteklerin geçtiği fonksiyon Ana fonksiyonumuz: request()
    // Bu, fetch'i sarmalayan (wrap eden) tek bir fonksiyon olacak.
    // path: hangi endpoint'e gideceğimiz (örnek: '/issues')
    // options: fetch ayarları (method, headers, body gibi)

    // Not: RequestInit, JavaScript’in fetch() fonksiyonuna verilen ikinci parametrenin türüdür.
    // fetch(url, options) işte o options dediğimiz şey RequestInit tipindedir. İçinde şunlar olabilir:

        /*     
        Anahtar	    Açıklama	                                Örnek
        method	    HTTP isteği türü	                        'GET', 'POST', 'PUT', 'DELETE'
        headers	    Eklemek istediğin header bilgileri	        { 'Content-Type': 'application/json' }
        body	    Göndereceğin veri	                        JSON.stringify({ title: 'test' })
        mode	    CORS ayarı	                                'cors', 'no-cors'
        credentials	Cookie gönderimi ayarı	                    'include', 'omit' 
        */

    // "new Headers()" → fetch API'nin yerleşik header sınıfı.
    const headers = new Headers(options.headers || {}) 
    //options.headers varsa onu alıyoruz, yoksa boş bir header oluşturuyoruz.

    if (auth.token){ // eger kullanici giris yapmaissa yani token varsa
        headers.set('Authorization', `Bearer ${auth.token}`)// header içine "Authorization: Bearer <token>" ekliyoruz.
    // "Bearer" standardıdır — backend bunu kontrol eder.
    }


    // composables/useApi.ts (request() içinde, fetch'ten ÖNCE ekle)
    if (auth.expiresAt && Date.now() > auth.expiresAt && path !== '/login') {
    // token süresi geçmiş → zorunlu çıkış
    auth.logout()
    location.hash = '#/login'
    throw new Error('token_expired')
    }

    // Demo: BASE_URL yoksa /login mock: burada simdilik fake login yapiyoruz
    if (!BASE_URL && path === '/login' && options.method === 'POST') {
      const body = typeof options.body === 'string' ? JSON.parse(options.body) : options.body
      const ok = body?.username === 'demo' && body?.password === '1234'
      if (!ok) { const e: any = new Error('invalid_credentials'); e.code = 401; throw e }
      return { accessToken: 'FAKE_' + Date.now() }
    }
      /* Hiç token (ya da oturum bilgisi) gönderilmemişse
    Token süresi dolmuşsa (expired)
    Token sahte veya geçersizse (invalid signature)
    Kullanıcı logout olmuş ama frontend hâlâ eski token’ı gönderiyorsa */



    // useApi.ts içinde, login mock'un hemen altına ekle:
    if (!BASE_URL && path === '/issues' && (options.method ?? 'GET') === 'GET') {
    const authz = headers.get('Authorization')
    if (!authz?.startsWith('Bearer ')) {
        const e: any = new Error('unauthorized'); e.code = 401; throw e
    }
    return [
      {
        id: '1',
        title: 'Set up project structure',
        status: 'backlog',
        priority: 'high',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Implement authentication flow',
        status: 'in_progress',
        priority: 'high',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        title: 'Design Kanban board layout',
        status: 'done',
        priority: 'medium',
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        title: 'Create reusable Base UI components',
        status: 'backlog',
        priority: 'medium',
        createdAt: new Date().toISOString()
      },
      {
        id: '5',
        title: 'Add filters: search, status, priority',
        status: 'in_progress',
        priority: 'low',
        createdAt: new Date().toISOString()
      },
      {
        id: '6',
        title: 'Polish UI and add accessibility tags',
        status: 'done',
        priority: 'low',
        createdAt: new Date().toISOString()
      },
      {
        id: '7',
        title: 'Implement edit & delete dialog',
        status: 'backlog',
        priority: 'high',
        createdAt: new Date().toISOString()
      }
    ]

    }


    // 🔹 Şimdi fetch isteğini atıyoruz:
    const res = await fetch(BASE_URL + path, {   // BASE_URL + path: tam URL (ör. 'https://api.myapp.com/issues')
        ...options,     // ...options: method, body gibi fetch ayarlarını olduğu gibi geçiriyoruz.
        headers     // headers: az önce oluşturduğumuz headers nesnesini ekliyoruz.
    })


    // 401 → sadece login dışındaki endpointlerde zorunlu çıkış


    if (res.status === 401 && path !== '/login') {
      auth.logout()
      location.hash = '#/login'
      throw new Error('unauthorized')
    }


    // Sunucudan gelen cevabın Content-Type'ına bakıyoruz.
    // JSON döndüyse (örneğin application/json) → otomatik olarak .json() ile parse ediyoruz.
    if (res.headers.get('content-type')?.includes('application/json')) {
      return res.json()
    }

    //10. Eğer JSON değilse (ör. bir dosya indiriliyorsa)
    // ham response objesini döndürüyoruz.
    return res

        
    }

    return { request }
}