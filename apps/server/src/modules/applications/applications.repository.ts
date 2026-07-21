import { db } from '../../db/index.js'
import { applications, companies, type Application } from '../../db/schema/index.js'

export const applicationsRepository = {

  // 企業作成 + 選考作成をトランザクションで一括処理
  createWithCompany: (userId: string, companyName: string): Promise<Application> =>
    db.transaction(async (tx) => {
      const [company] = await tx
        .insert(companies)
        .values({ userId, name: companyName })
        .returning()

      const [application] = await tx
        .insert(applications)
        .values({ userId, companyId: company!.id })
        .returning()

      return application!
    }),
}
