<template>
  <a-upload
    name="file"
    list-type="picture-card"
    show-upload-list
    :fileList="fileList"
    :customRequest="customRequest"
    @preview="handlePreview"
    @remove="handleRemove"
  >
    <div v-if="fileList.length < maxCount">
      <loading-outlined v-if="loading"></loading-outlined>
      <plus-outlined v-else></plus-outlined>
      <div class="ant-upload-text">图片上传</div>
    </div>
  </a-upload>
  <a-modal :open="previewShow" :title="previewTitle" :footer="null" :width="600" @cancel="previewShow = false">
    <img alt="example" style="width: 100%" :src="previewImage" />
  </a-modal>
</template>
<script setup>
import { ref } from 'vue'
import { message } from 'ant-design-vue'
import axios from 'axios'
import store from '@/store'

const props = defineProps({
  maxCount: {
    type: Number,
    default: 1
  }
})

const fileList = defineModel()

//上传主体
function useUpload() {
  // const fileList = ref([])
  const loading = ref(false)
  const previewShow = ref(false)
  const previewImage = ref('')
  const previewTitle = ref('')
  const handlePreview = file => {
    previewImage.value = file.url || file.preview || file.response.data
    previewShow.value = true
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1)
  }

  const handleRemove = info => {
    fileList.value = fileList.value.filter(item => item.uid != info.uid)
    // console.log('info==>', fileList.value)
  }

  const customRequest = data => {
    // console.log('data', data)
    const fileTypeList = ['image/jpeg', 'image/jpg', 'image/png', 'image/bmp', 'image/gif', 'image/mp4']
    if (!fileTypeList.includes(data.file.type)) {
      message.error('上传文件类型不正确!')
      return
    }
    const isLt2M = data.file.size / 1024 / 1024 < 5
    if (!isLt2M) {
      message.error('上传文件大小不能超过5MB!')
      return
    }
    loading.value = true
    axios
      .post(
        `${process.env.VUE_APP_BASE_API}/admin/goods/uploadGoodsImage`,
        { file: data.file },
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            token: store.getters.token
          }
        }
      )
      .then(res => {
        // console.log('res=>', res)

        setTimeout(() => {
          loading.value = false
          fileList.value = [...fileList.value, { url: `http://121.40.242.197:7005/mis/${res?.data?.data}` }]
          message.success('上传成功')
        }, 1500)
      })
      .catch(err => {})
    // filesUpload({ file: data.file })
    //   .then(res => {
    //     setTimeout(() => {
    //       loading.value = false
    //       fileList.value = [...fileList.value, { url: res.data }]
    //       message.success('上传成功')
    //     }, 1500)
    //   })
    //   .catch(err => {})
  }

  return {
    // fileList,
    loading,
    previewShow,
    previewImage,
    previewTitle,
    handlePreview,
    customRequest,
    handleRemove
  }
}

const { loading, previewShow, previewImage, previewTitle, handlePreview, customRequest, handleRemove } = useUpload()
</script>
<style lang="scss" scoped>
.avatar-uploader > .ant-upload {
  width: 128px;
  height: 128px;
  img {
    width: 100%;
    height: 100%;
  }
}
.ant-upload-select-picture-card i {
  font-size: 32px;
  color: #999;
}

.ant-upload-select-picture-card .ant-upload-text {
  margin-top: 8px;
  color: #666;
}
</style>
