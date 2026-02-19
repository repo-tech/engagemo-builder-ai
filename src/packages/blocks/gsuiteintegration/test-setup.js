// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { get } from 'http';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));



jest.mock("@react-native-community/google-signin", () => {
  const configure = jest.fn();
  let hasPlayServices = jest.fn(() => Promise.resolve(true)) //mock
  const signIn = jest.fn().mockResolvedValue({
    idToken: "mock-id-token",
    accessToken: "mock-access-token"
  });
  const signOut = jest.fn().mockResolvedValue();
  const isSignedIn = jest.fn().mockResolvedValue(true);
  const getTokens = jest.fn().mockResolvedValue({
    idToken: "mock-id-token",
    accessToken: "mock-access-token"
  });


  return {
    GoogleSignin: {
      hasPlayServices,
      configure,
      signIn,
      signOut,
      isSignedIn,
      getTokens,
    },
    GoogleLogin: {
      configure,
      hasPlayServices,
      signIn,
      isSignedIn,
      getTokens
    }
  };
});

jest.mock('@robinbobin/react-native-google-drive-api-wrapper', () => ({
    GDrive:class GDrive {
        files = {
            createFileMultipart: jest.fn(() => Promise.resolve({
                id: 'mock-file-id',
                name: 'mock-file-name',
                mimeType: 'mock-mime-type',
            })),
            list : jest.fn(()=>Promise.resolve({
              id: 'mock-file-id',
              name: 'mock-file-name',
              webViewLink: 'mock-link',
          })),

          newMultipartUploader: jest.fn().mockReturnThis(), 
          setData: jest.fn().mockReturnThis(), 
          setRequestBody: jest.fn().mockReturnThis(), 
          setIsBase64: jest.fn().mockReturnThis(), 
          execute:jest.fn(()=>Promise.resolve({
            id: 'mock-file-id',
            name: 'mock-file-name',
        }))
        };

      
    
       
    },
    MimeTypes:{
        BINARY : 'application/octet-stream',
        CSV : 'text/csv',
        FOLDER : 'application/vnd.google-apps.folder',
        JSON : 'application/json',
        JSON_UTF8 : 'application/json; charset=UTF-8',
        PDF : 'application/pdf',
        TEXT : 'text/plain'
      }
    
}));

global.window = {
  open:jest.fn()
}

global.Blob = jest.fn().mockImplementation((content, options) => ({
  content,
  options,
  type: options.type,
  size: content.length,
}));
global.FormData = jest.fn().mockImplementation(() => ({
  append: jest.fn(),
}));


jest.mock('react-native-fs', () => {
    return {
      mkdir: jest.fn(),
      moveFile: jest.fn(),
      copyFile: jest.fn(),
      pathForBundle: jest.fn(),
      pathForGroup: jest.fn(),
      getFSInfo: jest.fn(),
      getAllExternalFilesDirs: jest.fn(),
      unlink: jest.fn(),
      exists: jest.fn(),
      stopDownload: jest.fn(),
      resumeDownload: jest.fn(),
      isResumable: jest.fn(),
      stopUpload: jest.fn(),
      completeHandlerIOS: jest.fn(),
      readDir: jest.fn(),
      readDirAssets: jest.fn(),
      existsAssets: jest.fn(),
      readdir: jest.fn(),
      setReadable: jest.fn(),
      stat: jest.fn(),
      readFile: jest.fn(),
      read: jest.fn(),
      readFileAssets: jest.fn(),
      hash: jest.fn(),
      copyFileAssets: jest.fn(),
      copyFileAssetsIOS: jest.fn(),
      copyAssetsVideoIOS: jest.fn(),
      writeFile: jest.fn(),
      appendFile: jest.fn(),
      write: jest.fn(),
      downloadFile: jest.fn(),
      uploadFiles: jest.fn(),
      touch: jest.fn(),
      MainBundlePath: jest.fn(),
      CachesDirectoryPath: jest.fn(),
      DocumentDirectoryPath: jest.fn(),
      ExternalDirectoryPath: jest.fn(),
      ExternalStorageDirectoryPath: jest.fn(),
      TemporaryDirectoryPath: jest.fn(),
      LibraryDirectoryPath: jest.fn(),
      PicturesDirectoryPath: jest.fn(),
    };
  });

  jest.mock("gapi-script",()=>( {  
     gapi : {
      load: jest.fn((lib, callback) => callback()),
      auth2: {
        init: jest.fn().mockResolvedValue({
          signIn: jest.fn().mockResolvedValue({
            getBasicProfile: () => ({
              getId: jest.fn().mockReturnValue('123'),
              getName: jest.fn().mockReturnValue('John Doe'),
              getEmail: jest.fn().mockReturnValue('john.doe@example.com'),
              getImageUrl: jest.fn().mockReturnValue('http://example.com/image.jpg'),
            }),
            getAuthResponse: () => ({
              id_token: 'mock_id_token',
            }),
          }),
          signOut: jest.fn().mockResolvedValue({}),
        }),
        getAuthInstance: jest.fn().mockReturnValue({
          isSignedIn: {
            listen: jest.fn(), 
            get: ()=>true
          },
          currentUser: {
            get: jest.fn().mockReturnValue({
              getBasicProfile: jest.fn().mockReturnValue({
                getId: jest.fn().mockReturnValue('123'),
                getName: jest.fn().mockReturnValue('John Doe'),
                getEmail: jest.fn().mockReturnValue('john.doe@example.com'),
                getImageUrl: jest.fn().mockReturnValue('http://example.com/image.jpg'),
              }),
              getAuthResponse: jest.fn().mockReturnValue({
                id_token: 'mock_id_token',
              }),
            }),
          },
          signIn: jest.fn(()=>{
            get: ()=>true
          }),
          signOut: jest.fn()
        }),
      },
      client:{
        init: jest.fn().mockResolvedValue({}),
        request: jest.fn().mockResolvedValue({}),
        drive:{
          files:{
            list: jest.fn().mockResolvedValue({
              result: {
                files: [
                  {
                    "mimeType": "application/vnd.google-apps.document",
                    "id": "1HkBUF0ugXKwTz6jOpTW__aFAt6bquXgE6HHok5KLyTU",
                    "name": "Untitled document",
                    "modifiedTime": "2024-03-04T16:16:46.586Z"
                  },
                  {
                    "mimeType": "application/vnd.google-apps.document",
                    "id": "1HkBUF0ugXKwTz6jOpTW__aFAt6bquXgE6HHok5KL",
                    "name": "Dummy PDF",
                    "modifiedTime": "2024-03-04T16:17:46.586Z"
                  }
                ],
                
              },

            }),
            get: jest.fn().mockResolvedValue({
              result: {
                files: [
                  {
                    "mimeType": "application/vnd.google-apps.document",
                    "id": "1HkBUF0ugXKwTz6jOpTW__aFAt6bquXgE6HHok5KLyTU",
                    "name": "Untitled document",
                    "modifiedTime": "2024-03-04T16:16:46.586Z"
                  },
                  {
                    "mimeType": "application/vnd.google-apps.document",
                    "id": "1HkBUF0ugXKwTz6jOpTW__aFAt6bquXgE6HHok5KL",
                    "name": "Dummy PDF",
                    "modifiedTime": "2024-03-04T16:17:46.586Z"
                  }
                ],
                
              },
              headers: { 'Content-Type': 'text/plain' }


            }),
          }
        },
        getToken: jest.fn().mockResolvedValue({
          idToken: "mock-id-token",
          accessToken: "mock-access-token"
        })
      }
    }
  }
    // gapi : {
    //   load: jest.fn((lib, callback) => callback()),
    //   auth2: {
    //     init: jest.fn().mockResolvedValue({
    //       signIn: jest.fn().mockResolvedValue({
    //         getBasicProfile: () => ({
    //           getId: jest.fn().mockReturnValue('123'),
    //           getName: jest.fn().mockReturnValue('John Doe'),
    //           getEmail: jest.fn().mockReturnValue('john.doe@example.com'),
    //           getImageUrl: jest.fn().mockReturnValue('http://example.com/image.jpg'),
    //         }),
    //         getAuthResponse: () => ({
    //           id_token: 'mock_id_token',
    //         }),
    //       }),
    //       signOut: jest.fn().mockResolvedValue({}),
    //     }),
    //     getAuthInstance: jest.fn().mockReturnValue({
    //       currentUser: {
    //         get: jest.fn().mockReturnValue({
    //           getBasicProfile: jest.fn().mockReturnValue({
    //             getId: jest.fn().mockReturnValue('123'),
    //             getName: jest.fn().mockReturnValue('John Doe'),
    //             getEmail: jest.fn().mockReturnValue('john.doe@example.com'),
    //             getImageUrl: jest.fn().mockReturnValue('http://example.com/image.jpg'),
    //           }),
    //           getAuthResponse: jest.fn().mockReturnValue({
    //             id_token: 'mock_id_token',
    //           }),
    //         }),
    //       },
    //     }),
    //   },
    // }
  ))
  
  