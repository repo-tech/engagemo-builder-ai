const fs = require('fs')
const path = require('path')
const webpack = require('webpack')

const appDirectory = fs.realpathSync(process.cwd())
const resolveApp = relativePath => path.resolve(appDirectory, relativePath)

//MARK::Add Web Blocks
const appIncludes = [
resolveApp('../blocks/bulkuploading/src/'),
resolveApp('../blocks/core/src/'),
resolveApp('../blocks/search/src/'),
resolveApp('../blocks/social-media-account-registration/src/'),
resolveApp('../blocks/social-media-account/src/'),
resolveApp('../blocks/email-account-login/src/'),
resolveApp('../blocks/utilities/src/'),
resolveApp('../blocks/email-account-registration/src/'),
resolveApp('../blocks/country-code-selector/src/'),
resolveApp('../blocks/forgot-password/src/'),
resolveApp('../blocks/otp-input-confirmation/src/'),
resolveApp('../blocks/social-media-account-login/src/'),
resolveApp('../blocks/dashboard/src/'),
resolveApp('../blocks/importexportdata/src/'),
resolveApp('../blocks/interactivefaqs/src/'),
resolveApp('../blocks/analytics/src/'),
resolveApp('../blocks/filteritems/src/'),
resolveApp('../blocks/catalogue/src/'),
resolveApp('../blocks/annotations/src/'),
resolveApp('../blocks/categoriessubcategories/src/'),
resolveApp('../blocks/mobile-account-registration/src/'),
resolveApp('../blocks/pushnotifications/src/'),
resolveApp('../blocks/notifications/src/'),
resolveApp('../blocks/scheduling/src/'),
resolveApp('../blocks/videos/src/'),
resolveApp('../blocks/accountgroups/src/'),
resolveApp('../blocks/whiteboardcollaboration/src/'),
resolveApp('../blocks/carouseldisplay/src/'),
resolveApp('../blocks/comments/src/'),
resolveApp('../blocks/postcreation/src/'),
resolveApp('../blocks/customform/src/'),
resolveApp('../blocks/landingpage/src/'),
resolveApp('../blocks/Gallery/src/'),
resolveApp('../blocks/MultipageForms2/src/'),
resolveApp('../blocks/QuestionBank/src/'),
resolveApp('../blocks/Timeclock/src/'),
resolveApp('../blocks/RolesPermissions/src/'),
resolveApp('../blocks/PeopleManagement2/src/'),
resolveApp('../blocks/cflivestreamingsubfeature/src/'),
resolveApp('../blocks/VideoManagement/src/'),
resolveApp('../blocks/Notes/src/'),
resolveApp('../blocks/Download/src/'),
resolveApp('../blocks/TimesheetManagement/src/'),
resolveApp('../blocks/AssessmentTest/src/'),
resolveApp('../blocks/AudioLibrary/src/'),
resolveApp('../blocks/ContentManagement/src/'),
resolveApp('../blocks/CustomisableUserProfiles/src/'),
resolveApp('../blocks/DownloadPermissions/src/'),
resolveApp('../blocks/LiveStreaming/src/'),
resolveApp('../blocks/Settings5/src/'),
resolveApp('../blocks/CfCourseCreation23/src/'),
resolveApp('../blocks/CfQuestionBank2/src/'),
resolveApp('../blocks/CFWordCloud'),
resolveApp('../blocks/tasks'),
resolveApp('../blocks/gsuiteintegration'),

  resolveApp('src'),
  resolveApp('../components/src'),
  resolveApp('../framework/src'),
  resolveApp('../../node_modules/radar_sdk_js'),
  resolveApp('../../node_modules/react-native-elements'),
  resolveApp('../../node_modules/react-native-vector-icons'),
  resolveApp('../../node_modules/react-native-ratings'),
  resolveApp('../../node_modules/react-native-image-picker'),
  resolveApp('../../node_modules/react-native-check-box'),
  resolveApp('../../node_modules/react-native-calendars'),
  resolveApp('../../node_modules/react-native-swipe-gestures'),
  resolveApp('../../node_modules/react-native-password-strength-meter'),
  resolveApp('../../node_modules/@react-native-community/google-signin'),
  resolveApp('../../node_modules/react-to-pdf'),
  resolveApp('../blocks/restClient/src'),
  resolveApp('../blocks/alert/src'),
  resolveApp('../blocks/adapters/src'),
  resolveApp('../blocks/info-page/src')
]

const CompressionPlugin = require('compression-webpack-plugin'); //gzip
const BrotliPlugin = require('brotli-webpack-plugin'); //brotli

module.exports = function override(config, env) {
  // allow importing from outside of src folder
  config.resolve.plugins = config.resolve.plugins.filter(
    plugin => plugin.constructor.name !== 'ModuleScopePlugin'
  )
  config.module.rules[0].include = appIncludes
  config.module.rules[1] = null
  config.module.rules[2].oneOf[1].include = appIncludes
  config.module.rules[2].oneOf[1].options.plugins = [
    require.resolve('babel-plugin-react-native-web'),
  ].concat(config.module.rules[2].oneOf[1].options.plugins)
  config.module.rules = config.module.rules.filter(Boolean)
  config.plugins.push(
    new webpack.DefinePlugin({ __DEV__: env !== 'production' }),
    //gzip
    new CompressionPlugin({
      filename: '[path].gz[query]',
      algorithm: 'gzip',
      test: /\.(js|css|html|svg)$/,
      threshold: 8192,
      minRatio: 0.8
    }),
    //brotli plugin
    new BrotliPlugin({ 
      asset: '[path].br[query]',
      test: /\.(js|css|html|svg)$/,
      threshold: 10240,
      minRatio: 0.8
    }),
  )
  config.resolve.alias = {'react-native-maps': 'react-native-web-maps', 'react-native': 'react-native-web'};
  return config
}
