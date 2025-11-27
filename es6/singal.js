// class Apple {
//   constructor(com, creator, productors) {
//     if(!Apple.instance) {
//       this.com = com;
//       this.creator = creator;
//       this.productors = productors;
//       Apple.instance = this;
//     }
//     return Apple.instance
//   }
// }

// const apple1 = new Apple('苹果公司', '乔布斯', ['iphone', 'ipad']);
// const apple2 = new Apple('香蕉公司', '小王', ['banana', 'orange']);
// console.log('apple2', apple2.com);

class OAImgFileModel {
  constructor() {
    this.ext = '',
    this.fileName = ''
    this.filePath = ''
    this.file_size = null
  }
}

const oa_img_file_model = new OAImgFileModel()
// const oa_img_file_model = new OAImgFileModel('.png', '1.png', '/user/img', '1024')
oa_img_file_model.ext = '.png'
oa_img_file_model.fileName = '1.png'
oa_img_file_model.filePath = '/user/img'
oa_img_file_model.file_size = '1024'
console.log("oa_img_file_model", oa_img_file_model);