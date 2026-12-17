# React Native + Hermes keep rules are provided by the RN gradle plugin.
# Keep our native module so reflection-based bridge registration works.
-keep class com.aiassistant.overlay.** { *; }

# Nitro modules (react-native-mmkv 4) are resolved over JNI/reflection.
-keep class com.margelo.nitro.** { *; }
-keep class com.mrousavy.mmkv.** { *; }
-keep class com.facebook.jni.** { *; }
-keep @com.facebook.proguard.annotations.DoNotStrip class * { *; }
-keepclassmembers class * { @com.facebook.proguard.annotations.DoNotStrip *; }
