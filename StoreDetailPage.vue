<template>
  <q-page class="q-pa-md">
    <div class="row q-col-gutter-md">
      <!-- Language Selector -->
      <div class="col-12">
        <q-card class="q-mb-md">
          <q-card-section>
            <div class="text-h6">Select Language</div>
            <q-btn-toggle
              v-model="selectedLanguage"
              :options="languageOptions"
              color="primary"
              class="q-mt-sm"
            />
          </q-card-section>
        </q-card>
      </div>

      <!-- Store Information -->
      <div class="col-12 col-md-4">
        <q-card>
          <q-card-section>
            <div class="text-h6">{{ store.name }}</div>
            <div class="text-subtitle2 q-mt-sm">
              <q-icon name="location_on" class="q-mr-sm" />
              {{ store.city }}, {{ store.state }}
            </div>
            <div class="text-caption q-mt-sm">
              <q-icon name="phone" class="q-mr-sm" />
              {{ store.business_phone }}
            </div>
            <div class="text-caption">
              <q-icon name="email" class="q-mr-sm" />
              {{ store.email }}
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Markdown Description -->
      <div class="col-12 col-md-8">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">
              Description ({{ selectedLanguage.toUpperCase() }})
            </div>
            
            <!-- Loading state -->
            <div v-if="loading" class="text-center q-pa-lg">
              <q-spinner-dots size="50px" color="primary" />
              <div class="text-caption q-mt-sm">Loading description...</div>
            </div>

            <!-- Markdown content -->
            <div v-else-if="currentDescription">
              <MarkdownRenderer :content="currentDescription" />
            </div>

            <!-- Empty state -->
            <div v-else class="text-center q-pa-lg text-grey-6">
              <q-icon name="description" size="48px" />
              <div class="text-caption q-mt-sm">No description available</div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Raw JSON View (for debugging) -->
      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="text-h6">Raw Description Data</div>
            <q-btn
              @click="showRawData = !showRawData"
              :icon="showRawData ? 'expand_less' : 'expand_more'"
              :label="showRawData ? 'Hide Raw Data' : 'Show Raw Data'"
              color="secondary"
              flat
              class="q-mt-sm"
            />
            
            <div v-if="showRawData" class="q-mt-md">
              <q-input
                v-model="rawDescriptionText"
                type="textarea"
                readonly
                autogrow
                class="bg-grey-1"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref, computed, onMounted } from 'vue'
import MarkdownRenderer from './MarkdownRenderer.vue'

export default defineComponent({
  name: 'StoreDetailPage',
  components: {
    MarkdownRenderer
  },
  setup() {
    const selectedLanguage = ref('en')
    const loading = ref(false)
    const showRawData = ref(false)
    
    // Mock store data (thay thế bằng data thật từ API)
    const store = ref({
      name: 'Elaine Nail Spa',
      city: 'Powell',
      state: 'Ohio',
      business_phone: '6144460606',
      email: 'nailjob.us@gmail.com',
      description: {
        en: `# Looking for Experienced Nail Technicians

We are seeking skilled professionals for powder, dip, and water hand services.

## Compensation & Benefits
- **High income** based on ability
- **Guaranteed salary** for powder technicians: $1300+ per week
- **7/3 split** or better
- **Holiday bonuses**
- **Comfortable work environment**

## Location & Environment
- **High-end nail salon** with premium pricing
- **High tip potential** from classy, attractive white American customers
- **Prime location**: Next to Starbucks, behind Kroger market, opposite Giant Eagle
- **Multiple shopping centers** nearby

## Requirements & Perks
- **Ohio certificate** required
- **No supply charges** - supplies guaranteed
- **Turn split system** for fair distribution
- **No overcrowding** - limited number of workers
- **Local workers preferred** - no positions for workers from far away

## Training & Support
- **Long-term workers welcome**
- **Always ready to train** at any time
- **Trial period available**: 1-2 weeks if you'd like to try

## Contact Information
**Call us:**
- Shop: 614-446-0606
- Ngan: 984-789-8571

*If we don't answer, please leave a message. Thank you!*`,
        
        vi: `# Tuyển Dụng Thợ Làm Móng Có Kinh Nghiệm

Chúng tôi đang tìm kiếm những chuyên gia có tay nghề cao cho dịch vụ móng bột, nhúng và tay nước.

## Mức Lương & Phúc Lợi
- **Thu nhập cao** tùy theo năng lực
- **Lương đảm bảo** cho thợ làm móng bột: từ $1300 trở lên/tuần
- **Chia hơn 7/3**
- **Thưởng lễ hội**
- **Môi trường làm việc thoải mái**

## Vị Trí & Môi Trường
- **Tiệm làm móng cao cấp** với giá cả premium
- **Tiền tip cao** từ khách hàng Mỹ da trắng sang trọng, dễ thương
- **Vị trí đắc địa**: Cạnh Starbucks, phía sau chợ Kroger, đối diện chợ Giant Eagle
- **Nhiều trung tâm thương mại** gần đó

## Yêu Cầu & Đặc Quyền
- **Cần chứng chỉ Ohio**
- **Không phí cung cấp** - đảm bảo cung cấp
- **Hệ thống chia sẻ** công bằng
- **Không đông người** - số lượng thợ hạn chế
- **Ưu tiên thợ địa phương** - không có chỗ cho người làm việc ở xa

## Đào Tạo & Hỗ Trợ
- **Chào đón nhân viên lâu năm**
- **Luôn sẵn sàng đào tạo** bất cứ lúc nào
- **Có thể thử việc**: 1-2 tuần nếu bạn muốn thử

## Thông Tin Liên Hệ
**Gọi cho chúng tôi:**
- Cửa hàng: 614-446-0606
- Ngân: 984-789-8571

*Nếu chúng tôi không nghe máy, vui lòng để lại tin nhắn. Cảm ơn!*`,
        
        es: `# Buscamos Técnicos de Uñas con Experiencia

Estamos buscando profesionales calificados para servicios de powder, dip y manos con agua.

## Compensación y Beneficios
- **Altos ingresos** según capacidad
- **Salario garantizado** para técnicos de powder: $1300 o más por semana
- **División de más de 7/3**
- **Bonos de vacaciones**
- **Ambiente de trabajo cómodo**

## Ubicación y Ambiente
- **Salón de uñas de alta gama** con precios premium
- **Alto potencial de propinas** de clientes estadounidenses blancos elegantes
- **Ubicación privilegiada**: Junto a Starbucks, detrás del supermercado Kroger, frente al Giant Eagle
- **Múltiples centros comerciales** cercanos

## Requisitos y Privilegios
- **Certificado de Ohio** requerido
- **Sin cargos por suministros** - suministros garantizados
- **Sistema de división** justa
- **Sin hacinamiento** - número limitado de trabajadores
- **Trabajadores locales preferidos** - no hay puestos para trabajadores de lejos

## Capacitación y Apoyo
- **Trabajadores a largo plazo bienvenidos**
- **Siempre listos para capacitar** en cualquier momento
- **Período de prueba disponible**: 1-2 semanas si desea probar

## Información de Contacto
**Llámenos:**
- Tienda: 614-446-0606
- Ngan: 984-789-8571

*Si no contestamos, por favor deje un mensaje. ¡Gracias!*`,
        
        zh: `# 招聘有经验的美甲师

我们正在寻找技术娴熟的专业人士提供粉底、浸染和水手服务。

## 薪酬与福利
- **高收入**取决于能力
- **粉底工保证工资**：每周1300美元及以上
- **7/3以上分成**
- **节假日奖金**
- **舒适的工作环境**

## 位置与环境
- **高端美甲沙龙**，价格优惠
- **小费潜力高**，来自优雅可爱的美国白人顾客
- **黄金地段**：星巴克旁边，克罗格超市后面，巨鹰超市对面
- **多个购物中心**附近

## 要求与特权
- **需要俄亥俄州证书**
- **免供应费** - 供应保证
- **公平分配系统**
- **无拥挤** - 工人数量有限
- **优先考虑本地工人** - 不接受远方工人

## 培训与支持
- **欢迎长期员工**
- **随时准备培训**任何时间
- **试用期可用**：如果您愿意，可以试用1-2周

## 联系信息
**致电我们：**
- 商店：614-446-0606
- Ngan：984-789-8571

*如果我们没接电话，请留言。谢谢！*`
      }
    })

    const languageOptions = [
      { label: 'English', value: 'en' },
      { label: 'Tiếng Việt', value: 'vi' },
      { label: 'Español', value: 'es' },
      { label: '中文', value: 'zh' }
    ]

    const currentDescription = computed(() => {
      return store.value.description?.[selectedLanguage.value] || ''
    })

    const rawDescriptionText = computed(() => {
      return JSON.stringify(store.value.description, null, 2)
    })

    onMounted(() => {
      // Simulate loading
      loading.value = true
      setTimeout(() => {
        loading.value = false
      }, 1000)
    })

    return {
      store,
      selectedLanguage,
      languageOptions,
      currentDescription,
      loading,
      showRawData,
      rawDescriptionText
    }
  }
})
</script>

<style scoped>
.q-page {
  background-color: #f5f5f5;
}

.q-card {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style> 