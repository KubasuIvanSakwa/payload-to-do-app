import { env } from './../../lib/env';
import { Payload } from 'payload'

export async function seedAdmin(payload: Payload) {
    try{
        const response = await payload.create({
            collection: 'users',
            data: {
                email: env.CMS_SEED_ADMIN_EMAIL || '',
                password: env.CMS_SEED_ADMIN_PASSWORD || ''
            }
        })
        console.log("Admin user created: amsin ", response)

    } catch(error) {
        console.log(error)
    }
}

