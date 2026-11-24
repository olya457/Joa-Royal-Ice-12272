import UIKit
import React_RCTAppDelegate

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard let windowScene = scene as? UIWindowScene,
          let appDelegate = UIApplication.shared.delegate as? AppDelegate,
          let factory = appDelegate.reactNativeFactory else {
      return
    }

    let window = UIWindow(windowScene: windowScene)
    window.backgroundColor = UIColor(red: 0.051, green: 0.031, blue: 0.106, alpha: 1)
    self.window = window
    factory.startReactNative(
      withModuleName: "JoaCasinoRoyalIce",
      in: window,
      launchOptions: appDelegate.launchOptions
    )
  }
}
