import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xlpgurbkqaxfldorecsn.supabase.co'
const supabaseKey = 'sb_publishable_Cn5oOOwEd8Sd3N6Mna4h2g_McGmGDN1'

const supabase = createClient(supabaseUrl, supabaseKey)

async function query(sql) {
  const args = process.argv.slice(2)
  const table = args[0] || 'ranks'

  const { data, error } = await supabase.from(table).select('*')

  if (error) {
    console.error('Error:', error.message)
    return
  }

  console.log(`\n📊 Table: ${table}\n`)
  console.table(data)
}

query()
